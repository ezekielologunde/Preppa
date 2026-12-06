const HELP = "https://help.preppa.live";
const BOX = "w-full mx-auto max-w-[1180px] xl:max-w-[1320px] min-[1680px]:max-w-[1480px] px-4 min-[360px]:px-6 md:px-8";
const FOOTER_LINK = "inline-flex min-h-11 min-w-11 items-center justify-center transition-opacity hover:opacity-70";

export function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--line)" }}>
      <div className={`${BOX} py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[12px]`} style={{ color: "var(--ink-soft)" }}>
        <p>© 2026 Preppa</p>
        <nav className="flex flex-wrap items-center gap-x-3 font-semibold">
          <a href={HELP} className={FOOTER_LINK}>Help</a>
          <a href={`${HELP}/legal/terms`} className={FOOTER_LINK}>Terms</a>
          <a href={`${HELP}/legal/privacy`} className={FOOTER_LINK}>Privacy</a>
          <a href="https://www.instagram.com/preppa.live" target="_blank" rel="noreferrer" className={FOOTER_LINK}>Instagram</a>
          <a href="https://www.tiktok.com/@preppa.live" target="_blank" rel="noreferrer" className={FOOTER_LINK}>TikTok</a>
        </nav>
      </div>
    </footer>
  );
}
