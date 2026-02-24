export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-[980px] flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted-foreground">
          {'Built with \u2615 by 枸杞子 \u00B7'} {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-5">
          {[
            { name: "GitHub", href: "#" },
            { name: "Bilibili", href: "https://space.bilibili.com/234371121" },
            { name: "Twitter", href: "#" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.name === "Bilibili" ? "_blank" : undefined}
              rel={item.name === "Bilibili" ? "noopener noreferrer" : undefined}
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
