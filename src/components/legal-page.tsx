import Link from "next/link";
import "@/app/dashboard/dashboard.css";
import "./legal-page.css";
import { CONTACT, LEGAL_UPDATED } from "@/lib/legal/site";

export function ContactLink() {
  return (
    <a href={CONTACT.href} target="_blank" rel="noreferrer">
      {CONTACT.label}
    </a>
  );
}

export function LegalPage({
  title,
  intro,
  other,
  children,
}: {
  title: string;
  intro: string;
  other: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <div className="dash-root dark">
      <div className="d-app">
        <div className="d-app-frame lg-frame">
          <nav className="d-topnav">
            <div className="d-brand-row">
              <Link href="/" className="d-logo" aria-label="逼逼機器人 — 回首頁">
                <span className="mark">BB</span>
                <span className="bn">逼逼機器人</span>
              </Link>
            </div>
            <div className="d-account">
              <Link href={other.href} className="d-btn d-btn-ghost">
                {other.label}
              </Link>
            </div>
          </nav>
          <main className="lg-body">
            <header>
              <h1>{title}</h1>
              <p className="lg-date">
                最後更新：<time dateTime={LEGAL_UPDATED.iso}>{LEGAL_UPDATED.label}</time>
              </p>
              <p>{intro}</p>
            </header>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
