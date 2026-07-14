import { Link } from "react-router-dom"
import { Reveal } from "@/components/Reveal"
import { images } from "@/lib/images"

export function DiningTeaser() {
  return (
    <section className="relative">
      <div className="relative min-h-[80dvh]">
        <img
          src={images.restaurantDark}
          alt="Tables set for dinner in the garden restaurant, low light on dark wood"
          width={1600}
          height={1066}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-pine-950/55" />
        <div className="relative mx-auto flex min-h-[80dvh] max-w-7xl items-end px-4 pb-16 md:px-8 md:pb-24">
          <Reveal className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-bone-50/80">
              Dining
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-bone-50 md:text-5xl">
              Dinner in the walled garden
            </h2>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-bone-50/90">
              The restaurant serves what the east coast lands that morning.
              Breakfast from 7am, dinner from 6pm, and the kitchen stays open
              for residents until 11.
            </p>
            <Link
              to="/dining"
              className="mt-8 inline-block rounded-full border border-bone-50/60 px-6 py-3 text-sm font-semibold text-bone-50 backdrop-blur-sm transition-colors duration-200 hover:bg-bone-50/10"
            >
              See dining
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
