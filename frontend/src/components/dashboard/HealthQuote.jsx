import { useMemo } from "react";
import { HeartPulse } from "lucide-react";

const quotes = [
  {
    quote:
      "Take care of your lungs today so they can take care of you tomorrow.",
    author: "MediVision AI",
    image: "/images/health1.jpeg",
  },
  {
    quote:
      "Every breath is precious. Protect your respiratory health.",
    author: "World Health",
    image: "/images/health2.jpeg",
  },
  {
    quote:
      "A healthy lifestyle is the best medicine.",
    author: "MediVision AI",
    image: "/images/health3.jpeg",
  },
  {
    quote:
      "Health is the greatest wealth.",
    author: "Virgil",
    image: "/images/health4.jpeg",
  },
  {
    quote:
      "Good nutrition and exercise keep your lungs strong.",
    author: "Health Tip",
    image: "/images/health5.jpeg",
  },
];

export default function HealthQuote() {
  const randomQuote = useMemo(() => {
    return quotes[Math.floor(Math.random() * quotes.length)];
  }, []);

  return (
    <div className="mt-10 rounded-3xl bg-gradient-to-r from-cyan-600 to-blue-700 p-8 text-white shadow-xl">

      <div className="flex items-center gap-3 mb-5">

        <HeartPulse size={32} />

        <h2 className="text-2xl font-bold">
          Daily Health Inspiration
        </h2>

      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">

        <div>

          <p className="text-2xl italic leading-relaxed">
            "{randomQuote.quote}"
          </p>

          <p className="mt-4 font-semibold opacity-80">
            — {randomQuote.author}
          </p>

        </div>

        <div className="flex justify-center">

          <img
            src={randomQuote.image}
            className="w-72 rounded-2xl shadow-lg"
            alt="Health"
          />

        </div>

      </div>

    </div>
  );
}