import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { Rooms } from "@/components/Rooms"
import { Amenities } from "@/components/Amenities"
import { Dining } from "@/components/Dining"
import { Testimonial } from "@/components/Testimonial"
import { Location } from "@/components/Location"
import { CtaBand } from "@/components/CtaBand"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Rooms />
        <Amenities />
        <Dining />
        <Testimonial />
        <Location />
        <CtaBand />
      </main>
      <Footer />
    </>
  )
}

export default App
