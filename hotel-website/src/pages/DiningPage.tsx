import { Reveal } from "@/components/Reveal"
import { PageHeader } from "@/components/PageHeader"
import { CtaBand } from "@/components/CtaBand"
import { images } from "@/lib/images"

const hours = [
  { name: "Breakfast", time: "7:00 to 10:30, daily" },
  { name: "Dinner", time: "18:00 to 21:30, Tuesday to Saturday" },
  { name: "Residents' kitchen", time: "until 23:00, daily" },
  { name: "The bar", time: "12:00 to midnight, daily" },
]

export function DiningPage() {
  return (
    <>
      <PageHeader
        title="The garden restaurant"
        intro="One kitchen, thirty covers, and a menu written each morning around what the east coast boats land. Residents eat first; the neighbourhood takes the rest."
      />

      <div className="mx-auto max-w-7xl px-4 pb-24 md:px-8 md:pb-32">
        <Reveal>
          <img
            src={images.restaurantDark}
            alt="The garden restaurant set for dinner, low lamplight on dark wood tables"
            width={1600}
            height={1066}
            className="aspect-[16/8] w-full rounded-2xl object-cover"
          />
        </Reveal>

        <div className="mt-20 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <img
              src={images.dish}
              alt="A plated dish and a glass of white wine at dinner"
              width={1000}
              height={666}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Dinner
            </h2>
            <p className="mt-4 max-w-[56ch] leading-relaxed text-(--color-ink-soft)">
              Four courses, written daily. Expect langoustines from Fife,
              lamb from the Borders, and vegetables out of the walled garden
              in summer. The wine list stays short and mostly European.
            </p>
            <p className="mt-4 text-sm text-(--color-ink-soft)">
              Set menu £58. Residents' table d'hote £42.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal className="lg:order-2">
            <img
              src={images.breakfastRoom}
              alt="Morning light through the tall windows of the breakfast room"
              width={1000}
              height={662}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Breakfast
            </h2>
            <p className="mt-4 max-w-[56ch] leading-relaxed text-(--color-ink-soft)">
              Included with every room. A quiet buffet of pastries and fruit,
              then a short cooked menu: the full Scottish, omelettes, and
              porridge with heather honey. Taken in the garden room or sent
              upstairs.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={images.bar}
              alt="The bar team at work in the evening"
              width={1000}
              height={631}
              loading="lazy"
              className="h-[420px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-pine-950/80 via-pine-950/40 to-transparent" />
            <div className="absolute inset-0 flex items-center p-8 md:p-14">
              <div className="max-w-md">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-bone-50 md:text-4xl">
                  The bar
                </h2>
                <p className="mt-3 leading-relaxed text-bone-50/90">
                  A dark little room off the lobby with 80 or so Scottish
                  malts and a proper martini. No reservations; residents
                  always find a seat.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-20">
          <div className="rounded-2xl border border-(--color-line) bg-(--color-surface-raised) p-8 md:p-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Hours</h2>
            <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
              {hours.map((h) => (
                <div key={h.name} className="flex items-baseline justify-between gap-4 border-b border-(--color-line) pb-3">
                  <dt className="text-sm font-medium">{h.name}</dt>
                  <dd className="text-sm whitespace-nowrap text-(--color-ink-soft)">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-(--color-ink-soft)">
              Tables for non-residents: +44 131 556 2841.
            </p>
          </div>
        </Reveal>
      </div>

      <CtaBand />
    </>
  )
}
