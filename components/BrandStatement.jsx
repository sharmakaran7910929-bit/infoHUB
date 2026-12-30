
"use client";

import { useEffect, useState } from "react";

const words = [
  "Practical",
  "Research,",
  "Insights,",
  "Concepts",
  "&",
  "Exploration",
  "–",
  "Transforming",
  "Awareness,",
  "Guiding",
  "Human",
  "Understanding",
  "&",
  "Building",
  "Betterment.",
];

export default function BrandStatement() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let delay = isDeleting ? 120 : 220;

if (!isDeleting && displayedText === currentWord) {
  delay = 1800;
}

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Start deleting after the word is complete
        if (displayedText === currentWord) {
          setIsDeleting(true);
        } else {
          setDisplayedText(
            currentWord.substring(0, displayedText.length + 1)
          );
        }
      } else {
        // Delete one letter at a time
        if (displayedText.length > 0) {
          setDisplayedText(
            displayedText.substring(0, displayedText.length - 1)
          );
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

  return (
    <span
      className="inline-flex min-h-[1.5em] items-center"
      aria-label="Practical Research, Insights, Concepts and Exploration – Transforming Awareness, Guiding Human Understanding and Building Betterment."
    >
      <span
        className="font-bold text-blue-600"
        aria-hidden="true"
      >
        {displayedText}
      </span>

      <span
        className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-blue-600"
        aria-hidden="true"
      />
    </span>
  );
}
