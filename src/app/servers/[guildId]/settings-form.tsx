"use client";

import { useEffect, useId, useMemo, useState, useTransition } from "react";
import type { ChannelOption, GuildSettings, GuildSettingsInput } from "@/lib/admin/guild-settings";
import { saveSettingsAction, type SaveResult } from "./actions";

const DEFAULT = "";
const OFF = "off";

type Draft = {
  modules: Record<string, boolean>;
  /** 空字串＝預設，off＝不使用，其餘是頻道或身分組 ID */
  channels: Record<string, string>;
  roles: Record<string, string>;
  commandChannels: Record<string, string[]>;
};

const toChoice = (value: string | null | undefined) =>
  value === undefined ? DEFAULT : (value ?? OFF);

function toDraft(s: GuildSettings): Draft {
  return {
    modules: Object.fromEntries(s.modules.map((m) => [m.key, m.enabled])),
    channels: Object.fromEntries(s.channels.map((c) => [c.key, toChoice(c.value)])),
    roles: Object.fromEntries(s.roles.map((r) => [r.key, toChoice(r.value)])),
    commandChannels: Object.fromEntries(s.commandChannels.map((c) => [c.key, c.value])),
  };
}

const fromChoices = (choices: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(choices)
      .filter(([, v]) => v !== DEFAULT)
      .map(([k, v]) => [k, v === OFF ? null : v]),
  );

function toInput(draft: Draft): GuildSettingsInput {
  return {
    modules: draft.modules,
    channels: fromChoices(draft.channels),
    roles: fromChoices(draft.roles),
    commandChannels: draft.commandChannels,
  };
}

function groupByCategory(channels: ChannelOption[]) {
  const groups = new Map<string, ChannelOption[]>();
  for (const c of channels) {
    const key = c.category ?? "沒有分類";
    groups.set(key, [...(groups.get(key) ?? []), c]);
  }
  return [...groups];
}

export function SettingsForm({ settings }: { settings: GuildSettings }) {
  const [saved, setSaved] = useState(() => toDraft(settings));
  const [draft, setDraft] = useState(saved);
  const [result, setResult] = useState<SaveResult | null>(
    settings.needsSync
      ? { ok: true, retry: true, message: "上次儲存後，Discord 的指令選單沒有更新成功，請按「重新同步」。" }
      : null,
  );
  const [pending, startTransition] = useTransition();

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const modules = useMemo(() => new Map(settings.modules.map((m) => [m.key, m])), [settings]);
  const isOn = (key: string | null): boolean => {
    if (!key) return true;
    return draft.modules[key] && (modules.get(key)?.requires ?? []).every(isOn);
  };

  const byType = useMemo(
    () => ({
      text: settings.options.channels.filter((c) => c.type === "text"),
      voice: settings.options.channels.filter((c) => c.type === "voice"),
    }),
    [settings],
  );

  function edit(change: (d: Draft) => Draft) {
    setResult(null);
    setDraft(change);
  }
  const set = <K extends keyof Draft>(section: K, key: string, value: Draft[K][string]) =>
    edit((d) => ({ ...d, [section]: { ...d[section], [key]: value } }));

  function save() {
    const sent = draft;
    startTransition(async () => {
      const r = await saveSettingsAction(settings.guild.id, toInput(sent)).catch(() => ({
        ok: false,
        message: "連線中斷，設定沒有儲存，請再試一次。",
      }));
      setResult(r);
      if (r.ok) setSaved(sent);
    });
  }

  const channelField = (c: GuildSettings["channels"][number]) => (
    <ChannelField
      key={c.key}
      def={c}
      value={draft.channels[c.key]}
      options={byType[c.type]}
      onChange={(v) => set("channels", c.key, v)}
    />
  );

  const general = settings.channels.filter((c) => !c.module);
  const buckets = settings.commandChannels.filter((c) => isOn(c.module));

  return (
    <div className="sv-form">
      <section className="sv-section">
        <h2>公告總頻道</h2>
        <p className="sv-lead">先選這一個就能開始用，其他設定之後再調整也可以。</p>
        <div className="d-card sv-pad">{general.map(channelField)}</div>
      </section>

      <section className="sv-section">
        <h2>功能與通知</h2>
        <p className="sv-lead">關掉的功能不會出現在指令選單，也不會發公告。玩家的逼幣和道具會保留，重新打開就能接著玩。</p>
        <div className="sv-modules">
          {settings.modules.map((m) => {
            const missing = m.requires.filter((key) => !isOn(key)).map((key) => modules.get(key)!.name);
            const channels = settings.channels.filter((c) => c.module === m.key);
            const roles = settings.roles.filter((r) => r.module === m.key);
            const on = isOn(m.key);
            return (
              <article key={m.key} className={`d-card sv-module${on ? "" : " sv-module-off"}`}>
                <label className="sv-module-head">
                  <span className="sv-emoji" aria-hidden="true">
                    {m.emoji}
                  </span>
                  <span className="sv-module-text">
                    <strong>{m.name}</strong>
                    <small>{m.description}</small>
                    {draft.modules[m.key] && missing.length > 0 && (
                      <small className="sv-warn">要先打開「{missing.join("」「")}」才會生效。</small>
                    )}
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    className="sv-switch"
                    checked={draft.modules[m.key]}
                    onChange={(e) => set("modules", m.key, e.target.checked)}
                  />
                </label>
                {on && channels.length + roles.length > 0 && (
                  <details className="sv-details">
                    <summary>通知設定（{channels.length + roles.length}）</summary>
                    <div className="sv-fields">
                      {channels.map(channelField)}
                      {roles.map((r) => (
                        <RoleField
                          key={r.key}
                          def={r}
                          value={draft.roles[r.key]}
                          options={settings.options.roles}
                          onChange={(v) => set("roles", r.key, v)}
                        />
                      ))}
                    </div>
                  </details>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="sv-section">
        <h2>指令可以用在哪裡</h2>
        <p className="sv-lead">
          沒有選頻道就代表到處都能用。選了之後，在其他頻道輸入會提醒玩家換地方。每類最多 {settings.maxCommandChannels} 個。
        </p>
        <div className="d-card sv-pad sv-fields">
          {buckets.map((c) => (
            <CommandChannels
              key={c.key}
              name={c.name}
              value={draft.commandChannels[c.key]}
              max={settings.maxCommandChannels}
              options={byType.text}
              onChange={(v) => set("commandChannels", c.key, v)}
            />
          ))}
        </div>
      </section>

      <div className="sv-savebar">
        <span
          role="status"
          className={result ? (result.ok && !result.retry ? "d-tx-pos" : "d-tx-neg") : undefined}
        >
          {result?.message ?? (dirty ? "有還沒儲存的變更。" : "目前沒有變更。")}
        </span>
        <span className="sv-savebar-actions">
          <button
            type="button"
            className="d-btn d-btn-ghost"
            disabled={!dirty || pending}
            onClick={() => edit(() => saved)}
          >
            還原
          </button>
          <button
            type="button"
            className="d-btn d-btn-discord"
            disabled={!(dirty || result?.retry) || pending}
            onClick={save}
          >
            {pending ? "儲存中…" : result?.retry ? "重新同步" : "儲存設定"}
          </button>
        </span>
      </div>
    </div>
  );
}

function ChannelOptions({ options }: { options: ChannelOption[] }) {
  return groupByCategory(options).map(([category, list]) => (
    <optgroup key={category} label={category}>
      {list.map((o) => (
        <option key={o.id} value={o.id}>
          {o.type === "voice" ? "🔊 " : "# "}
          {o.name}
        </option>
      ))}
    </optgroup>
  ));
}

function ChannelField({
  def,
  value,
  options,
  onChange,
}: {
  def: GuildSettings["channels"][number];
  value: string;
  options: ChannelOption[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  const picked = options.find((o) => o.id === value);
  const unknown = value !== DEFAULT && value !== OFF && !picked;
  return (
    <div className="sv-field">
      <label htmlFor={id}>
        <strong>{def.name}</strong>
        <small>
          {def.description}
          {def.private && " 內容只適合管理員看，請選不公開的頻道。"}
        </small>
      </label>
      <div>
        <select
          id={id}
          className="d-resolve-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value={DEFAULT}>預設：{def.defaultLabel}</option>
          {def.offLabel && <option value={OFF}>不指定：{def.offLabel}</option>}
          {unknown && <option value={value}>已刪除或你看不到的頻道</option>}
          <ChannelOptions options={options} />
        </select>
        {picked && picked.missing.length > 0 && (
          <small className="sv-warn">機器人在這個頻道缺少權限：{picked.missing.join("、")}</small>
        )}
      </div>
    </div>
  );
}

function RoleField({
  def,
  value,
  options,
  onChange,
}: {
  def: GuildSettings["roles"][number];
  value: string;
  options: { id: string; name: string }[];
  onChange: (value: string) => void;
}) {
  const id = useId();
  const unknown = value !== DEFAULT && value !== OFF && !options.some((o) => o.id === value);
  return (
    <div className="sv-field">
      <label htmlFor={id}>
        <strong>{def.name}</strong>
        <small>{def.description}</small>
      </label>
      <select
        id={id}
        className="d-resolve-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value={DEFAULT}>{def.hasDefault ? "預設：沿用原本的設定" : "預設：不標記"}</option>
        {def.hasDefault && <option value={OFF}>不標記</option>}
        {unknown && <option value={value}>已刪除的身分組</option>}
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            @{o.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function CommandChannels({
  name,
  value,
  max,
  options,
  onChange,
}: {
  name: string;
  value: string[];
  max: number;
  options: ChannelOption[];
  onChange: (value: string[]) => void;
}) {
  const id = useId();
  const nameOf = (channelId: string) => options.find((o) => o.id === channelId)?.name ?? "已刪除或看不到的頻道";
  return (
    <div className="sv-field">
      <label htmlFor={id}>
        <strong>{name}</strong>
        {value.length === 0 && <small>到處都能用</small>}
      </label>
      <div>
        {value.length > 0 && (
          <ul className="sv-chips">
            {value.map((channelId) => (
              <li key={channelId}>
                #{nameOf(channelId)}
                <button
                  type="button"
                  aria-label={`${name}移除 ${nameOf(channelId)}`}
                  onClick={() => onChange(value.filter((v) => v !== channelId))}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
        <select
          id={id}
          className="d-resolve-input"
          value=""
          disabled={value.length >= max}
          onChange={(e) => onChange([...value, e.target.value])}
        >
          <option value="">{value.length >= max ? `已選滿 ${max} 個` : "加入頻道…"}</option>
          <ChannelOptions options={options.filter((o) => !value.includes(o.id))} />
        </select>
      </div>
    </div>
  );
}
