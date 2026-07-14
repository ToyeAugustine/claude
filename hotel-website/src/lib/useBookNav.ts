import { useCallback } from "react"
import { useLocation, useNavigate } from "react-router-dom"

/** Navigate to the booking bar on the home page from anywhere in the site. */
export function useBookNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return useCallback(() => {
    const scroll = () =>
      document.getElementById("book")?.scrollIntoView({ block: "center" })
    if (location.pathname === "/") {
      scroll()
    } else {
      navigate("/")
      setTimeout(scroll, 80)
    }
  }, [location.pathname, navigate])
}
