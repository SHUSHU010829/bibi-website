import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdminApiError, adminApiConfigured } from "@/lib/admin/fetcher";
import { getGuildSettings } from "@/lib/admin/guild-settings";
import { readSession } from "@/lib/donation/session";
import { GuildIcon } from "../guild-icon";
import { SettingsForm } from "./settings-form";

export default async function ServerSettingsPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  if (!/^\d{15,20}$/.test(guildId)) notFound();

  const session = await readSession();
  if (!session) redirect(`/api/auth/discord/login?next=/servers/${guildId}`);

  if (!adminApiConfigured()) return <Unavailable />;
  const settings = await getGuildSettings(session.id, guildId).catch((err) => {
    if (err instanceof AdminApiError && err.status === 403) return "forbidden" as const;
    return null;
  });

  if (settings === "forbidden") {
    return (
      <div className="d-empty">
        你沒有這個伺服器的「管理伺服器」權限，或這個伺服器還沒開放使用。
        <Link href="/servers" className="d-empty-link">
          回伺服器列表
        </Link>
      </div>
    );
  }
  if (!settings) return <Unavailable />;

  return (
    <main className="sv-main">
      <header className="sv-head">
        <div className="sv-title">
          <GuildIcon name={settings.guild.name} icon={settings.guild.icon} />
          <div>
            <Link href="/servers" className="sv-back">
              ← 換一個伺服器
            </Link>
            <h1>{settings.guild.name}</h1>
          </div>
        </div>
      </header>
      <SettingsForm settings={settings} />
    </main>
  );
}

function Unavailable() {
  return (
    <div className="d-empty">
      目前連不到機器人，或機器人不在這個伺服器。
      <Link href="/servers" className="d-empty-link">
        回伺服器列表
      </Link>
    </div>
  );
}
