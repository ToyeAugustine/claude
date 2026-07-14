import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { List, X } from "@phosphor-icons/react"
import { cn } from "@/lib/utils"
import { useBookNav } from "@/lib/useBookNav"

const links = [
  { label: "Rooms", to: "/rooms" },
  { label: "Dining", to: "/dining" },
  { label: "Location", to: "/location" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const goBook = useBookNav()

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm transition-colors duration-200 hover:text-(--color-ink)",
      isActive ? "font-semibold text-(--color-ink)" : "text-(--color-ink-soft)",
    )

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-(--color-line)/60 bg-(--color-surface)/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[72px] md:px-8">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
          The Ashbourne
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <button
            onClick={goBook}
            className="cursor-pointer rounded-full bg-(--color-accent) px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-(--color-accent-strong) active:scale-[0.98]"
          >
            Check availability
          </button>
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
          <NavLink
            key={l.to}
            to={l.to}
            onClick={() => setOpen(false)}
            className="block py-3 text-base text-(--color-ink)"
          >
            {l.label}
          </NavLink>
        ))}
        <button
          onClick={() => {
            setOpen(false)
            goBook()
          }}
          className="mt-3 block w-full cursor-pointer rounded-full bg-(--color-accent) px-5 py-3 text-center text-sm font-semibold text-white"
        >
          Check availability
        </button>
      </div>
    </header>
  )
}
