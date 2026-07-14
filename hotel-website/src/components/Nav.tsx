import { useState } from "react"
import { List, X } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"

const links = [
  { label: "Rooms", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Dining", href: "#dining" },
  { label: "Location", href: "#location" },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-(--color-line)/60 bg-(--color-surface)/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8">
        <a href="#top" className="font-display text-2xl font-semibold tracking-tight">
          The Ashbourne
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-(--color-ink-soft) transition-colors duration-200 hover:text-(--color-ink)"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#book"
            className="rounded-full bg-(--color-accent) px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-(--color-accent-strong) active:scale-[0.98]"
          >
            Check availability
          </a>
        </div>

        <button
          className="cursor-pointer p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <List size={24} />}
        </button>
      </nav>

      <div
        className={cn(
          "border-t border-(--color-line)/60 px-4 pb-6 md:hidden",
          open ? "block" : "hidden",
        )}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="block py-3 text-base text-(--color-ink)"
          >
            {l.label}
          </a>
        ))}
        <a
          href="#book"
          onClick={() => setOpen(false)}
          className="mt-3 block rounded-full bg-(--color-accent) px-5 py-3 text-center text-sm font-semibold text-white"
        >
          Check availability
        </a>
      </div>
    </header>
  )
}
