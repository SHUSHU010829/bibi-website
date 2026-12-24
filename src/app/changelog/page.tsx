import Link from "next/link";
import { CHANGE_KIND_LABELS, RELEASES } from "@/lib/changelog/entries";

function fmtDate(date: string): string {
  const [y, m, d] = date.split("-");
  return `${y} 年 ${Number(m)} 月 ${Number(d)} 日`;
}

export default function ChangelogPage() {
  const releases = [...RELEASES].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <header className="cl-head">
        <h1>更新日誌</h1>
        <p>逼逼機器人最近上線了什麼。收錄 2026 年 9 月中以後的更新。</p>
      </header>

      <ol className="cl-list">
        {releases.map((r) => (
          <li key={`${r.date}-${r.title}`} className="cl-release">
            <time className="cl-date" dateTime={r.date}>
              {fmtDate(r.date)}
            </time>
            <article className="cl-card">
              <h2>{r.title}</h2>
              <ul>
                {r.items.map((item) => (
                  <li key={item.text}>
                    <span className={`cl-kind cl-kind-${item.kind}`}>
                      {CHANGE_KIND_LABELS[item.kind]}
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              {r.docs && (
                <Link className="cl-docs" href={r.docs.href}>
                  看說明：{r.docs.label} →
                </Link>
              )}
            </article>
          </li>
        ))}
      </ol>
    </>
  );
}
