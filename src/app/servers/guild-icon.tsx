export function GuildIcon({ name, icon }: { name: string; icon: string | null }) {
  return icon ? (
    <img className="sv-icon" src={icon} alt="" width={48} height={48} />
  ) : (
    <span className="sv-icon" aria-hidden="true">
      {[...name][0]}
    </span>
  );
}
