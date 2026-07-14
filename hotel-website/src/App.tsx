import { HashRouter, Route, Routes } from "react-router-dom"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import { Home } from "@/pages/Home"
import { RoomsPage } from "@/pages/RoomsPage"
import { DiningPage } from "@/pages/DiningPage"
import { LocationPage } from "@/pages/LocationPage"

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/dining" element={<DiningPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  )
}

export default App
