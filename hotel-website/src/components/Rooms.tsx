import { motion, useReducedMotion } from "motion/react"
import { Reveal } from "@/components/Reveal"
import { img } from "@/lib/utils"

const rooms = [
  {
    name: "Garden Room",
    price: 185,
    size: "22 m²",
    blurb: "Ground floor, looking onto the walled garden. King bed, rainfall shower, writing desk.",
    seed: "ashbourne-garden-room-interior",
  },
  {
    name: "Terrace Room",
    price: 240,
    size: "28 m²",
    blurb: "Second floor with a private stone terrace. King bed, freestanding bath, reading chairs.",
    seed: "ashbourne-terrace-room-bath",
  },
  {
    name: "Ashbourne Suite",
    price: 395,
    size: "46 m²",
    blurb: "The corner of the terrace. Separate sitting room, fireplace, and views over Drummond Place.",
    seed: "ashbourne-suite-sitting-room",
  },
]

export function Rooms() {
  const reduce = useReducedMotion()

  return (
    <section id="rooms" className="scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-(--color-ink-soft)">
            Rooms
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-tight md:text-5xl">
            Forty-eight rooms, no two alike
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {rooms.map((room, i) => (
            <Reveal key={room.name} delay={i * 0.08}>
              <motion.a
                href="#book"
                whileHover={reduce ? {} : { y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group block overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-surface-raised)"
              >
                <div className="overflow-hidden">
                  <img
                    src={img(room.seed, 800, 600)}
                    alt={`${room.name} at The Ashbourne`}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold">{room.name}</h3>
                    <span className="text-sm text-(--color-ink-soft)">{room.size}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-(--color-ink-soft)">
                    {room.blurb}
                  </p>
                  <p className="mt-5 text-sm">
                    <span className="font-semibold">From £{room.price}</span>
                    <span className="text-(--color-ink-soft)"> / night, breakfast included</span>
                  </p>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
