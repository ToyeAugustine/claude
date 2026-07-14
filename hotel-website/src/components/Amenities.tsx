import { Barbell, Flower, SwimmingPool, Wine } from "@phosphor-icons/react"
import { Reveal } from "@/components/Reveal"
import { img } from "@/lib/utils"

export function Amenities() {
  return (
    <section id="amenities" className="scroll-mt-20 bg-(--color-surface-sunken) py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-medium tracking-tight md:text-5xl">
            The hotel keeps you longer than you planned
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-4 md:grid-rows-[repeat(2,minmax(220px,auto))]">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl">
              <img
                src={img("ashbourne-indoor-pool-stone", 1000, 1100)}
                alt="The vaulted stone pool room in the hotel basement"
                width={1000}
                height={1100}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950/85 to-transparent p-6 pt-16">
                <SwimmingPool size={26} className="text-bone-50" />
                <h3 className="mt-2 font-display text-2xl font-semibold text-bone-50">
                  Pool and steam room
                </h3>
                <p className="mt-1 text-sm text-bone-50/90">
                  A 15-metre pool under the original stone vaults. Open 6am to 10pm.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-pine-800 p-6 text-bone-50">
              <Flower size={26} />
              <div>
                <h3 className="font-display text-2xl font-semibold">Treatment rooms</h3>
                <p className="mt-1 text-sm text-bone-50/85">
                  Two rooms, a short menu done well. Book before arrival; weekends fill first.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-(--color-line) bg-(--color-surface-raised) p-6">
              <Barbell size={26} className="text-(--color-ink-soft)" />
              <div>
                <h3 className="font-display text-xl font-semibold">Gym</h3>
                <p className="mt-1 text-sm text-(--color-ink-soft)">
                  Small, well-kept, open around the clock.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="relative h-full min-h-[220px] overflow-hidden rounded-2xl">
              <img
                src={img("ashbourne-bar-dark-wood", 700, 700)}
                alt="The dark-panelled bar off the lobby"
                width={700}
                height={700}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950/85 to-transparent p-6 pt-14">
                <Wine size={24} className="text-bone-50" />
                <h3 className="mt-2 font-display text-xl font-semibold text-bone-50">The bar</h3>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
