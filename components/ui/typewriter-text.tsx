"use client"

import { motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

type TypewriterTextProps = {
  phrases: string[]
  typeSpeedMs?: number
  deleteSpeedMs?: number
  pauseMs?: number
  className?: string
}

type Phase = "pause" | "deleting" | "typing"

export function TypewriterText({
  phrases,
  typeSpeedMs = 55,
  deleteSpeedMs = 30,
  pauseMs = 2200,
  className,
}: TypewriterTextProps) {
  const reduceMotion = useReducedMotion() ?? false
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState(phrases[0] ?? "")
  const [phase, setPhase] = useState<Phase>("pause")

  const phraseCount = phrases.length

  useEffect(() => {
    if (reduceMotion || phraseCount === 0) return

    const currentPhrase = phrases[phraseIndex] ?? ""
    let timer: ReturnType<typeof setTimeout>

    if (phase === "pause") {
      timer = setTimeout(() => setPhase("deleting"), pauseMs)
    } else if (phase === "deleting") {
      if (text.length > 0) {
        timer = setTimeout(() => setText(text.slice(0, -1)), deleteSpeedMs)
      } else {
        setPhraseIndex((current) => (current + 1) % phraseCount)
        setPhase("typing")
        return
      }
    } else if (text.length < currentPhrase.length) {
      timer = setTimeout(
        () => setText(currentPhrase.slice(0, text.length + 1)),
        typeSpeedMs,
      )
    } else {
      setPhase("pause")
      return
    }

    return () => clearTimeout(timer)
  }, [
    text,
    phase,
    phraseIndex,
    phraseCount,
    reduceMotion,
    phrases,
    typeSpeedMs,
    deleteSpeedMs,
    pauseMs,
  ])

  const cursorClassName =
    "ml-1 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] bg-primary"

  if (reduceMotion) {
    return (
      <span className={cn(className)}>
        {phrases[0] ?? ""}
        <span aria-hidden className={cursorClassName} />
      </span>
    )
  }

  return (
    <span className={className}>
      {text}
      <motion.span
        aria-hidden
        className={cursorClassName}
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 0.9,
          ease: "linear",
          repeat: Infinity,
          times: [0, 0.5, 0.5, 1],
        }}
      />
    </span>
  )
}
