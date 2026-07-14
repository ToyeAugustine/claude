import { motion, useReducedMotion } from "motion/react"

export function PageHeader({
  title,
  intro,
}: {
  title: string
  intro: string
}) {
  const reduce = useReducedMotion()
  return (
    <div className="mx-auto max-w-7xl px-4 pt-36 pb-16 md:px-8 md:pt-44 md:pb-20">
      <motion.h1
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl font-display text-5xl leading-[1.05] font-medium tracking-tight md:text-6xl"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 max-w-[52ch] text-lg leading-relaxed text-(--color-ink-soft)"
      >
        {intro}
      </motion.p>
    </div>
  )
}
