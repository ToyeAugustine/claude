import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight } from "@phosphor-icons/react"
import { Reveal } from "@/components/Reveal"
import { rooms } from "@/lib/rooms-data"

const featured = [rooms[0], rooms[2], rooms[4]]

export function RoomsPreview() {
  const reduce = useReducedMotion()

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-(--color-ink-soft)">
                Rooms
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-4xl font-medium tracking-tight md:text-5xl">
                Forty-eight rooms, no two alike
              </h2>
            </div>
            <Link
              to="/rooms"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-(--color-ink) hover:text-(--color-accent)"
            >
              See all rooms
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {featured.map((room, i) => (
            <Reveal key={room.slug} delay={i * 0.08}>
              <motion.div
                whileHover={reduce ? {} : { y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="group h-full overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-surface-raised)"
              >
                <Link to="/rooms" className="flex h-full flex-col">
                  <div className="overflow-hidden">
                    <img
                      src={room.image}
                      alt={`${room.name} at The Ashbourne`}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-semibold">{room.name}</h3>
                      <span className="text-sm text-(--color-ink-soft)">{room.size}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-(--color-ink-soft)">
                      {room.short}
                    </p>
                    <p className="mt-auto pt-5 text-sm">
                      <span className="font-semibold">From £{room.price}</span>
                      <span className="text-(--color-ink-soft)"> / night, breakfast included</span>
                    </p>
                  </div>
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
