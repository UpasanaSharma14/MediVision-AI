import { useMemo } from "react";

const quotes = [
  "Early Detection Saves Lives ❤️",
  "AI Helping Doctors Make Better Decisions.",
  "Your Health is Our Highest Priority.",
  "Every Breath Matters.",
  "Empowering Healthcare with Artificial Intelligence.",
  "Healthy Lungs, Healthy Life.",
];

export default function Quote() {
  const quote = useMemo(() => {
    return quotes[Math.floor(Math.random() * quotes.length)];
  }, []);

  return (
    <p className="mt-8 text-center text-cyan-100 text-lg italic max-w-md">
      "{quote}"
    </p>
  );
}