"use client"

import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

type WordRotateProps = {
  words: string[]
  intervalMs?: number
  className?: string
}

export function WordRotate({
  words,
  intervalMs = 2500,
  className,
}: WordRotateProps) {
  const reduceMotion = useReducedMotion() ?? false
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduceMotion || words.length <= 1) return

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % words.length)
    }, intervalMs)

    return () => clearInterval(timer)
  }, [words.length, intervalMs, reduceMotion])

  const currentWord = words[index] ?? ""

  if (reduceMotion) {
    return <span className={className}>{currentWord}</span>
  }

  return (
    <span className="relative inline-flex h-5 overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={currentWord}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className={cn("inline-block whitespace-nowrap", className)}
        >
          {currentWord}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
