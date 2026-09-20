import { motion } from "framer-motion";
import { useState } from "react";

export default function Particles() {
  const [particles] = useState(() =>
    [...Array(35)].map(() => ({
      size: 4 + Math.random() * 14,
      left: `${Math.random() * 100}%`,
      x: [
        0,
        Math.random() * 40 - 20,
        Math.random() * 60 - 30,
        Math.random() * 40 - 20,
      ],
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 10,
    }))
  );

  return (
    <>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/20 backdrop-blur-sm"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            bottom: "-50px",
          }}
          animate={{
            y: [0, -900],
            x: p.x,
            opacity: [0, 0.7, 0.3, 0],
            scale: [0.5, 1.1, 1.4, 1.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </>
  );
}