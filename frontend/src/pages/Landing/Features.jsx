import { motion } from "framer-motion";
import {
  BrainCircuit,
  Activity,
  FileText,
  History,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "AI Diagnosis",
    desc: "Advanced ResNet50 model automatically analyzes chest X-rays to detect pneumonia with high confidence.",
    icon: BrainCircuit,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Fast Prediction",
    desc: "Optimized inference delivers accurate diagnostic results in just a few seconds.",
    icon: Activity,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Confidence Analysis",
    desc: "Each prediction includes confidence scores to improve trust and decision-making.",
    icon: BarChart3,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Medical Reports",
    desc: "Generate structured reports that are ready for review, download and documentation.",
    icon: FileText,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Patient History",
    desc: "View previous scans and maintain a complete diagnostic timeline in one place.",
    icon: History,
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Secure Platform",
    desc: "JWT authentication, encrypted APIs and secure storage ensure patient data protection.",
    icon: ShieldCheck,
    color: "from-pink-500 to-rose-600",
  },
];

export default function Features() {
  return (
    <section className="relative overflow-hidden py-10 bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-900">

      {/* Background Glow */}

      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-cyan-400/20 blur-[180px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-20"
        >

          <span className="inline-block rounded-full bg-cyan-500/20 border border-cyan-400/30 px-5 py-2 text-cyan-300 font-semibold tracking-wider">
            PLATFORM FEATURES
          </span>

          <h2 className="mt-6 text-5xl lg:text-6xl font-extrabold text-white">
            Everything You Need
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-300 leading-8">
            MediVision AI combines intelligent diagnosis, real-time analysis,
            patient management and secure reporting into one modern platform.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: .6,
                  delay: index * .08,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="
                  h-[330px]
                  rounded-[30px]
                  bg-white/10
                  backdrop-blur-xl
                  border
                  border-white/10
                  p-8
                  shadow-2xl
                  hover:border-cyan-400/40
                  hover:bg-white/15
                  transition-all
                  duration-500
                  flex
                  flex-col
                "
              >

                {/* Icon */}

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color}
                  flex items-center justify-center shadow-xl`}
                >

                  <Icon
                    size={30}
                    className="text-white"
                  />

                </div>

                {/* Title */}

                <h3 className="mt-8 text-3xl font-bold text-white">

                  {feature.title}

                </h3>

                {/* Description */}

                <p className="mt-5 text-slate-300 leading-8 flex-grow">

                  {feature.desc}

                </p>

                {/* Bottom */}

                <div className="border-t border-white/10 pt-5 flex justify-between items-center">

                  <span className="text-cyan-300 font-medium">
                    AI Powered
                  </span>

                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">

                    <Icon
                      size={18}
                      className="text-cyan-300"
                    />

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}