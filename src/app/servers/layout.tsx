import type { Metadata } from "next";
import Link from "next/link";
import "../dashboard/dashboard.css";
import "./servers.css";
import { readSession } from "@/lib/donation/session";

export const metadata: Metadata = {
  title: "伺服器設定 — 逼逼機器人",
  description: "設定你的伺服器要開哪些功能、通知發到哪個頻道。",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ServersLayout({ children }: { children: React.ReactNode }) {
  const session = await readSession();

  return (
    <div className="dash-root dark">
      <div className="d-app">
        <div className="d-app-frame">
          <nav className="d-topnav">
            <div className="d-brand-row">
              <Link href="/" className="d-logo" aria-label="逼逼機器人 — 回首頁">
                <span className="mark">BB</span>
                <span className="bn">
                  SER<em>VERS</em>
                </span>
              </Link>
            </div>
            <div className="d-account">
              {session && (
                <span className="d-account-name">{session.globalName ?? session.username}</span>
              )}
              <Link href="/docs/server-settings" className="d-btn d-btn-ghost">
                說明
              </Link>
              <Link href="/dashboard" className="d-btn d-btn-ghost">
                Dashboard
              </Link>
            </div>
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}
