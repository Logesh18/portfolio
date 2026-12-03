"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";

/** Roles shown by the typing effect: all taken from the resume/CV skill set. */
export const TYPING_ROLES = [
  "Full Stack Developer",
  "React & Next.js Engineer",
  "Angular Developer",
  "React Native Developer",
  "Node.js API Builder",
  "IoT & Real-Time Systems Dev",
];

interface TypewriterTextProps {
  words?: string[];
  className?: string;
  cursorClassName?: string;
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
  /** Optional static text shown before the typed word. */
  prefix?: React.ReactNode;
}

/**
 * Types each word, pauses, deletes it, then moves on to the next one.
 * - Screen readers get the full list once (aria-label), not every keystroke.
 * - With "reduce motion" enabled, it shows the first word without animating.
 * - Server render shows the first word, so there is no hydration mismatch or empty flash.
 */
export function TypewriterText({
  words = TYPING_ROLES,
  className,
  cursorClassName,
  typeMs = 75,
  deleteMs = 40,
  holdMs = 1600,
  prefix,
}: TypewriterTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || words.length < 2) return;
    // Show the server-rendered first word for a moment, then start erasing it.
    const t = setTimeout(() => {
      setDeleting(true);
      setAnimate(true);
    }, holdMs);
    return () => clearTimeout(t);
  }, [words.length, holdMs]);

  useEffect(() => {
    if (!animate) return;
    const current = words[wordIndex] ?? "";
    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === current) delay = holdMs;

    const t = setTimeout(() => {
      if (!deleting) {
        if (text === current) setDeleting(true);
        else setText(current.slice(0, text.length + 1));
      } else if (text.length > 0) {
        setText(current.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [animate, deleting, text, wordIndex, words, typeMs, deleteMs, holdMs]);

  return (
    <span className={cn("inline-flex items-baseline", className)} aria-label={words.join(", ")} role="text">
      {prefix}
      <span aria-hidden="true" className="whitespace-pre">{text}</span>
      <span
        aria-hidden="true"
        className={cn("ml-0.5 inline-block w-[3px] self-stretch rounded-sm bg-current animate-typing-caret", cursorClassName)}
      />
    </span>
  );
}
