import { Reveal } from "@/components/Reveal"
import { PageHeader } from "@/components/PageHeader"
import { CtaBand } from "@/components/CtaBand"
import { rooms } from "@/lib/rooms-data"
import { cn } from "@/lib/utils"

export function RoomsPage() {
  return (
    <>
      <PageHeader
        title="Rooms and suites"
        intro="Five kinds of room across four Georgian floors. Every rate includes breakfast in the garden restaurant, and dogs are welcome on the ground floor."
      />

      <div className="mx-auto max-w-7xl space-y-20 px-4 pb-24 md:px-8 md:pb-32">
        {rooms.map((room, i) => (
          <Reveal key={room.slug}>
            <article
              className={cn(
                "grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14",
              )}
            >
              <img
                src={room.image}
                alt={`${room.name} at The Ashbourne`}
                width={1000}
                height={700}
                loading={i === 0 ? "eager" : "lazy"}
                className={cn(
                  "aspect-[4/3] w-full rounded-2xl object-cover",
                  i % 2 === 1 && "lg:order-2",
                )}
              />
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                    {room.name}
                  </h2>
                  <span className="text-sm text-(--color-ink-soft)">{room.size}</span>
                </div>
                <p className="mt-4 max-w-[56ch] leading-relaxed text-(--color-ink-soft)">
                  {room.long}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {room.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-(--color-line) px-3.5 py-1.5 text-xs font-medium text-(--color-ink-soft)"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm">
                  <span className="font-semibold">From £{room.price}</span>
                  <span className="text-(--color-ink-soft)"> / night, breakfast included</span>
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <CtaBand />
    </>
  )
}
