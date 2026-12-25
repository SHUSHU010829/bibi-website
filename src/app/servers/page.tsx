import Link from "next/link";
import { redirect } from "next/navigation";
import { adminApiConfigured } from "@/lib/admin/fetcher";
import { listManagedGuilds } from "@/lib/admin/guild-settings";
import { readSession } from "@/lib/donation/session";
import { GuildIcon } from "./guild-icon";

export default async function ServersPage() {
  const session = await readSession();
  if (!session) redirect("/api/auth/discord/login?next=/servers");

  const result = adminApiConfigured()
    ? await listManagedGuilds(session.id).catch(() => null)
    : null;
  if (!result) {
    return <div className="d-empty">目前連不到機器人，請稍後再試。</div>;
  }

  return (
    <main className="sv-main">
      <header className="sv-head">
        <div>
          <h1>選一個伺服器</h1>
          <p>這裡列出機器人已加入、而且你有「管理伺服器」權限的伺服器。</p>
        </div>
        {result.inviteUrl && (
          <a className="d-btn d-btn-discord" href={result.inviteUrl} target="_blank" rel="noreferrer">
            邀請到其他伺服器
          </a>
        )}
      </header>

      {result.guilds.length === 0 ? (
        <div className="d-empty">
          找不到你能管理的伺服器。
          <br />
          請確認機器人已經加入，而且你的身分組有「管理伺服器」權限。
        </div>
      ) : (
        <ul className="sv-guilds">
          {result.guilds.map((g) => {
            const body = (
              <>
                <GuildIcon name={g.name} icon={g.icon} />
                <span className="sv-guild-text">
                  <strong>{g.name}</strong>
                  <small>
                    {g.served ? `${g.memberCount.toLocaleString("zh-TW")} 位成員` : "還沒開放使用"}
                  </small>
                </span>
              </>
            );
            return (
              <li key={g.id}>
                {g.served ? (
                  <Link href={`/servers/${g.id}`} className="sv-guild">
                    {body}
                    <span className="sv-go">設定</span>
                  </Link>
                ) : (
                  <div className="sv-guild sv-guild-off">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
