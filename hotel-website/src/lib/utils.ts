import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Scene palettes for the self-contained artifact build, where the CSP
 * blocks external image hosts. Each photo slot renders as a layered
 * gradient in the scene's own light instead of a broken request.
 */
const scenes: Record<string, [string, string, string]> = {
  "ashbourne-georgian-hotel-facade": ["#1a2d24", "#2f5540", "#b45309"],
  "ashbourne-garden-room-interior": ["#dde8e0", "#c2d4c8", "#3d6b52"],
  "ashbourne-terrace-room-bath": ["#eeece3", "#dcd5c2", "#b45309"],
  "ashbourne-suite-sitting-room": ["#23402f", "#3d6b52", "#92400e"],
  "ashbourne-indoor-pool-stone": ["#12201a", "#2f5540", "#7fa892"],
  "ashbourne-bar-dark-wood": ["#1a140e", "#3d2b1a", "#b45309"],
  "ashbourne-garden-restaurant-evening": ["#16241d", "#2f5540", "#d97706"],
  "edinburgh-new-town-street": ["#c9c8bd", "#8f9c8f", "#47564e"],
}

function gradientScene(seed: string, w: number, h: number) {
  const [a, b, c] =
    scenes[seed] ?? ["#1a2d24", "#3d6b52", "#b45309"]
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">` +
    `<defs>` +
    `<linearGradient id="g" x1="0" y1="0" x2="0.7" y2="1">` +
    `<stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/>` +
    `</linearGradient>` +
    `<radialGradient id="r" cx="0.75" cy="0.25" r="0.9">` +
    `<stop offset="0" stop-color="${c}" stop-opacity="0.5"/>` +
    `<stop offset="0.6" stop-color="${c}" stop-opacity="0"/>` +
    `</radialGradient>` +
    `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2"/>` +
    `<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"/></filter>` +
    `</defs>` +
    `<rect width="${w}" height="${h}" fill="url(#g)"/>` +
    `<rect width="${w}" height="${h}" fill="url(#r)"/>` +
    `<rect width="${w}" height="${h}" filter="url(#n)"/>` +
    `</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function img(seed: string, w: number, h: number) {
  if (import.meta.env.VITE_ARTIFACT) {
    return gradientScene(seed, w, h)
  }
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}
