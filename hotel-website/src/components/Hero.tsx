import { motion, useReducedMotion } from "motion/react"
import { img } from "@/lib/utils"
import { BookingBar } from "@/components/BookingBar"

export function Hero() {
  const reduce = useReducedMotion()

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
        }

  return (
    <section id="top" className="relative min-h-[100dvh] pt-16 md:pt-[72px]">
      <div className="mx-auto grid min-h-[calc(100dvh-72px)] max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="max-w-xl">
          <motion.h1
            {...enter(0)}
            className="font-display text-5xl leading-[1.05] font-medium tracking-tight md:text-6xl"
          >
            A quiet address in Edinburgh's New Town
          </motion.h1>
          <motion.p
            {...enter(0.12)}
            className="mt-6 max-w-[46ch] text-lg leading-relaxed text-(--color-ink-soft)"
          >
            Forty-eight rooms in a Georgian terrace, a garden restaurant, and
            staff who remember your name.
          </motion.p>
          <motion.div {...enter(0.24)} id="book" className="mt-10 scroll-mt-28">
            <BookingBar />
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:block"
        >
          <img
            src={img("ashbourne-georgian-hotel-facade", 980, 1240)}
            alt="The Georgian stone facade of The Ashbourne at dusk, warm light in the tall windows"
            width={980}
            height={1240}
            fetchPriority="high"
            className="h-[78dvh] w-full rounded-2xl object-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}
