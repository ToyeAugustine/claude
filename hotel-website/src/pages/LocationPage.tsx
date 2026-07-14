import { Reveal } from "@/components/Reveal"
import { PageHeader } from "@/components/PageHeader"
import { CtaBand } from "@/components/CtaBand"
import { images } from "@/lib/images"

const nearby = [
  { place: "Waverley Station", time: "12 min walk" },
  { place: "Princes Street", time: "8 min walk" },
  { place: "Royal Botanic Garden", time: "10 min walk" },
  { place: "Stockbridge", time: "7 min walk" },
  { place: "The Castle", time: "18 min walk" },
  { place: "Edinburgh Airport", time: "25 min by tram" },
]

export function LocationPage() {
  return (
    <>
      <PageHeader
        title="On Drummond Place, in the New Town"
        intro="A residential Georgian square east of Dundas Street: ten minutes on foot from the centre of town, and far enough from the Royal Mile to sleep with the windows open."
      />

      <div className="mx-auto max-w-7xl px-4 pb-24 md:px-8 md:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <img
              src={images.entranceNight}
              alt="The hotel entrance at night, lamplight on the wet stone"
              width={1300}
              height={866}
              className="aspect-[5/4] w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Getting here
            </h2>
            <dl className="mt-6 space-y-4 text-sm leading-relaxed text-(--color-ink-soft)">
              <div>
                <dt className="font-semibold text-(--color-ink)">By train</dt>
                <dd>
                  Waverley Station is a 12-minute walk or a 5-minute taxi.
                  Porters can meet trains by arrangement.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-(--color-ink)">By air</dt>
                <dd>
                  The tram runs from Edinburgh Airport to St Andrew Square in
                  about 25 minutes; we are 6 minutes on foot from the stop.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-(--color-ink)">By car</dt>
                <dd>
                  Valet parking is £30 a night, booked ahead. On-street
                  permits are available for short stays.
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Close by
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((n) => (
              <li
                key={n.place}
                className="flex items-baseline justify-between gap-4 border-b border-(--color-line) pb-3"
              >
                <span className="text-sm font-medium">{n.place}</span>
                <span className="text-sm whitespace-nowrap text-(--color-ink-soft)">{n.time}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-20">
          <div className="rounded-2xl border border-(--color-line) bg-(--color-surface-raised) p-8 md:p-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Contact</h2>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-(--color-ink-soft)">
              <p>The Ashbourne, 14 Drummond Place, Edinburgh EH3 6PN</p>
              <p>+44 131 556 2841</p>
              <p>stay@theashbourne.co.uk</p>
            </address>
            <p className="mt-4 text-sm text-(--color-ink-soft)">
              The desk is staffed around the clock; someone will always answer.
            </p>
          </div>
        </Reveal>
      </div>

      <CtaBand />
    </>
  )
}
