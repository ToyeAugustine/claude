import { Reveal } from "@/components/Reveal"
import { useBookNav } from "@/lib/useBookNav"

export function CtaBand() {
  const goBook = useBookNav()

  return (
    <section className="bg-pine-950 py-20 text-bone-50 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 md:flex-row md:items-center md:px-8">
        <Reveal>
          <h2 className="max-w-xl font-display text-4xl font-medium tracking-tight md:text-5xl">
            Book direct for our best rate and a late checkout
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <button
            onClick={goBook}
            className="inline-block cursor-pointer rounded-full bg-(--color-accent) px-8 py-4 text-sm font-semibold whitespace-nowrap text-white transition-all duration-200 hover:bg-(--color-accent-strong) active:scale-[0.98]"
          >
            Check availability
          </button>
        </Reveal>
      </div>
    </section>
  )
}
