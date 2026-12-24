import type { Metadata } from "next";
import Link from "next/link";
import "../dashboard/dashboard.css";
import "./changelog.css";

export const metadata: Metadata = {
  title: "更新日誌 — 逼逼機器人",
  description: "逼逼機器人最近上線了什麼：新功能、數值調整與修正。",
};

export default function ChangelogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dash-root dark">
      <div className="d-app">
        <div className="d-app-frame cl-frame">
          <nav className="d-topnav">
            <div className="d-brand-row">
              <Link href="/" className="d-logo" aria-label="逼逼機器人 — 回首頁">
                <span className="mark">BB</span>
                <span className="bn">
                  CHANGE<em>LOG</em>
                </span>
              </Link>
            </div>
            <div className="d-account">
              <Link href="/docs" className="d-btn d-btn-ghost">
                查看文件
              </Link>
              <Link href="/dashboard" className="d-btn d-btn-ghost">
                我的儀表板
              </Link>
            </div>
          </nav>
          {children}
        </div>
      </div>
    </div>
  );
}
