import { useState } from "react"
import { CalendarBlank, Users } from "@phosphor-icons/react"

export function BookingBar() {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [error, setError] = useState<string | null>(null)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!checkIn || !checkOut) {
      setError("Choose a check-in and check-out date to see rates.")
      return
    }
    if (checkOut <= checkIn) {
      setError("Check-out must be after check-in.")
      return
    }
    setError(null)
    window.alert(
      `Availability request: ${checkIn} to ${checkOut}, ${guests} guest(s). Connect this form to your booking engine.`,
    )
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-(--color-line) bg-(--color-surface-raised)/90 p-4 shadow-[0_12px_40px_rgba(18,32,26,0.08)] backdrop-blur-sm"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto]">
        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-(--color-ink-soft)">
            Check-in
          </span>
          <div className="flex items-center gap-2 rounded-lg border border-(--color-line) px-3 py-2.5">
            <CalendarBlank size={18} className="shrink-0 text-(--color-ink-soft)" />
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Check-in date"
            />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-(--color-ink-soft)">
            Check-out
          </span>
          <div className="flex items-center gap-2 rounded-lg border border-(--color-line) px-3 py-2.5">
            <CalendarBlank size={18} className="shrink-0 text-(--color-ink-soft)" />
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
              aria-label="Check-out date"
            />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-(--color-ink-soft)">
            Guests
          </span>
          <div className="flex items-center gap-2 rounded-lg border border-(--color-line) px-3 py-2.5">
            <Users size={18} className="shrink-0 text-(--color-ink-soft)" />
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full cursor-pointer bg-transparent text-sm outline-none"
              aria-label="Number of guests"
            >
              {["1", "2", "3", "4"].map((n) => (
                <option key={n} value={n}>
                  {n} {n === "1" ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </div>
        </label>

        <button
          type="submit"
          className="cursor-pointer self-end rounded-lg bg-(--color-accent) px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-all duration-200 hover:bg-(--color-accent-strong) active:scale-[0.98]"
        >
          Check availability
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-(--color-accent-strong)">
          {error}
        </p>
      )}
    </form>
  )
}
