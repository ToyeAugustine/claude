import { Reveal } from "@/components/Reveal"

export function Testimonial() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <Reveal>
          <blockquote className="font-display text-3xl leading-snug font-medium tracking-tight md:text-4xl">
            "The kind of hotel you plan the rest of the trip around. We came
            for two nights and stayed for five."
          </blockquote>
          <footer className="mt-6 text-sm text-(--color-ink-soft)">
            Marta Osei, guest from Lisbon
          </footer>
        </Reveal>
      </div>
    </section>
  )
}
