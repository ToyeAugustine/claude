import { Hero } from "@/components/Hero"
import { RoomsPreview } from "@/components/RoomsPreview"
import { Amenities } from "@/components/Amenities"
import { DiningTeaser } from "@/components/DiningTeaser"
import { Testimonial } from "@/components/Testimonial"
import { CtaBand } from "@/components/CtaBand"

export function Home() {
  return (
    <>
      <Hero />
      <RoomsPreview />
      <Amenities />
      <DiningTeaser />
      <Testimonial />
      <CtaBand />
    </>
  )
}
