export function Footer() {
  return (
    <footer className="border-t border-(--color-line) py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-2xl font-semibold">The Ashbourne</p>
          <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-(--color-ink-soft)">
            A four-star hotel in a Georgian terrace on Drummond Place,
            Edinburgh.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Visit</p>
          <ul className="mt-3 space-y-2 text-(--color-ink-soft)">
            <li><a href="#rooms" className="hover:text-(--color-ink)">Rooms</a></li>
            <li><a href="#amenities" className="hover:text-(--color-ink)">Amenities</a></li>
            <li><a href="#dining" className="hover:text-(--color-ink)">Dining</a></li>
            <li><a href="#location" className="hover:text-(--color-ink)">Location</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Contact</p>
          <address className="mt-3 space-y-2 not-italic text-(--color-ink-soft)">
            <p>14 Drummond Place, Edinburgh EH3 6PN</p>
            <p>+44 131 556 2841</p>
            <p>stay@theashbourne.co.uk</p>
          </address>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl px-4 md:px-8">
        <p className="border-t border-(--color-line) pt-6 text-xs text-(--color-ink-soft)">
          The Ashbourne Hotel Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
