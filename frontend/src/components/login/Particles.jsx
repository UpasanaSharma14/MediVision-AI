import { motion } from "framer-motion";

export default function Particles() {
  return (
    <>
      {[...Array(35)].map((_, i) => {
        const size = 4 + Math.random() * 14;

        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/20 backdrop-blur-sm"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              bottom: "-50px",
            }}
            animate={{
              y: [0, -900],
              x: [
                0,
                Math.random() * 40 - 20,
                Math.random() * 60 - 30,
                Math.random() * 40 - 20,
              ],
              opacity: [0, 0.7, 0.3, 0],
              scale: [0.5, 1.1, 1.4, 1.8],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "easeOut",
            }}
          />
        );
      })}
    </>
  );
}