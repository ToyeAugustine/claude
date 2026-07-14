import { Reveal } from "@/components/Reveal"
import { img } from "@/lib/utils"

const nearby = [
  { place: "Waverley Station", time: "12 min walk" },
  { place: "Princes Street", time: "8 min walk" },
  { place: "Royal Botanic Garden", time: "10 min walk" },
  { place: "Edinburgh Airport", time: "25 min by tram" },
]

export function Location() {
  return (
    <section id="location" className="scroll-mt-20 bg-(--color-surface-sunken) py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 md:px-8 lg:grid-cols-2">
        <Reveal>
          <img
            src={img("edinburgh-new-town-street", 900, 720)}
            alt="A cobbled New Town street of Georgian townhouses near the hotel"
            width={900}
            height={720}
            loading="lazy"
            className="aspect-[5/4] w-full rounded-2xl object-cover"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-medium tracking-tight md:text-5xl">
            On Drummond Place, in the New Town
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-(--color-ink-soft)">
            A residential Georgian square, ten minutes on foot from the city's
            centre and a short taxi from everything else.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {nearby.map((n) => (
              <li key={n.place} className="flex items-baseline justify-between gap-4 border-b border-(--color-line) pb-3">
                <span className="text-sm font-medium">{n.place}</span>
                <span className="text-sm whitespace-nowrap text-(--color-ink-soft)">{n.time}</span>
              </li>
            ))}
          </ul>
          <address className="mt-8 text-sm not-italic text-(--color-ink-soft)">
            14 Drummond Place, Edinburgh EH3 6PN
            <br />
            +44 131 556 2841 · stay@theashbourne.co.uk
          </address>
        </Reveal>
      </div>
    </section>
  )
}
