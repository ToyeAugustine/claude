import { images } from "@/lib/images"

export interface Room {
  slug: string
  name: string
  price: number
  size: string
  short: string
  long: string
  features: string[]
  image: string
}

export const rooms: Room[] = [
  {
    slug: "garden-room",
    name: "Garden Room",
    price: 185,
    size: "22 m²",
    short: "Ground floor, looking onto the walled garden. King bed, rainfall shower, writing desk.",
    long: "Quiet rooms on the garden side of the house. A king bed dressed in linen, a marble shower room, and a desk by the window where breakfast can be brought up.",
    features: ["King bed", "Rainfall shower", "Garden view", "Desk"],
    image: images.roomKing,
  },
  {
    slug: "townhouse-room",
    name: "Townhouse Room",
    price: 205,
    size: "24 m²",
    short: "First floor, tall Georgian windows over the square. King bed and a deep window seat.",
    long: "On the first floor with the tallest windows in the house. Morning light lands on the writing table; the window seat is built for one more chapter before dinner.",
    features: ["King bed", "Square view", "Window seat", "Bath and shower"],
    image: images.roomCity,
  },
  {
    slug: "terrace-room",
    name: "Terrace Room",
    price: 240,
    size: "28 m²",
    short: "Second floor with a private stone terrace. King bed, freestanding bath, reading chairs.",
    long: "Dark timber, warm lamplight, and a private stone terrace above the garden. The freestanding bath sits by the window; the terrace takes coffee in the morning and a dram at night.",
    features: ["Private terrace", "Freestanding bath", "King bed", "Evening turndown"],
    image: images.roomDarkWood,
  },
  {
    slug: "drummond-suite",
    name: "Drummond Suite",
    price: 320,
    size: "38 m²",
    short: "A proper sitting room with sofas, plus a quiet bedroom at the back of the house.",
    long: "A suite arranged for staying in: sofas around a low table, a dining nook for room service, and a bedroom set at the back of the house where the city goes quiet.",
    features: ["Separate sitting room", "Dining nook", "King bed", "Two TVs"],
    image: images.roomStudio,
  },
  {
    slug: "ashbourne-suite",
    name: "Ashbourne Suite",
    price: 395,
    size: "46 m²",
    short: "The top of the house. Exposed stone, beamed ceilings, a fireplace, and views over Drummond Place.",
    long: "The oldest corner of the building, kept as found: exposed stone walls, timber beams, and a working fireplace. Views run over the rooftops of Drummond Place to the Firth on a clear day.",
    features: ["Working fireplace", "Exposed stone", "Rooftop views", "Complimentary minibar"],
    image: images.roomHeritage,
  },
]
