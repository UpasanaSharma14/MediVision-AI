import { motion } from "framer-motion";
import {
  UploadCloud,
  ScanSearch,
  BrainCircuit,
  Stethoscope,
  FileText,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    title: "Upload Chest X-ray",
    desc: "Upload a chest X-ray securely in JPG, PNG or JPEG format.",
    icon: UploadCloud,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Image Processing",
    desc: "AI enhances and preprocesses the image before analysis.",
    icon: ScanSearch,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "AI Detection",
    desc: "ResNet50 detects pneumonia with high confidence.",
    icon: BrainCircuit,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Clinical Review",
    desc: "Confidence score and recommendations are generated.",
    icon: Stethoscope,
    color: "from-emerald-500 to-green-600",
  },
  {
    title: "Download Report",
    desc: "Download a complete medical report instantly.",
    icon: FileText,
    color: "from-orange-500 to-red-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-950 pt-14 pb-24">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-cyan-400/20 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-blue-500/20 blur-[180px]" />

      <div className="relative max-w-screen-2xl mx-auto px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-16"
        >

          <span className="inline-block rounded-full bg-cyan-500/10 border border-cyan-400/30 px-5 py-2 text-cyan-300 font-semibold tracking-widest">
            AI WORKFLOW
          </span>

          <h2 className="mt-5 text-5xl font-extrabold text-white">
            How MediVision AI Works
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-slate-300 leading-8">
            Our AI transforms a chest X-ray into an accurate clinical
            prediction through a fast and transparent workflow.
          </p>

        </motion.div>

        {/* Desktop */}

        <div className="hidden xl:flex items-center justify-center gap-4">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <>
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * .15,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                  }}
                  className="relative w-[210px] h-[330px] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl p-6 flex flex-col items-center"
                >

                  {/* Step Number */}

                  <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-cyan-500 text-white font-bold flex items-center justify-center shadow-lg">
                    {index + 1}
                  </div>

                  {/* Icon */}

                  <div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color}
                    flex items-center justify-center shadow-xl`}
                  >
                    <Icon size={34} className="text-white" />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-white text-center min-h-[70px]">
                    {step.title}
                  </h3>

                  <p className="mt-5 text-slate-300 text-center leading-7 flex-grow">
                    {step.desc}
                  </p>

                </motion.div>

                {index !== steps.length - 1 && (

                  <motion.div
                    animate={{
                      x: [0, 6, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.2,
                    }}
                    className="flex items-center justify-center shrink-0"
                  >
                    <ArrowRight
                      size={34}
                      className="text-cyan-300"
                    />
                  </motion.div>

                )}

              </>
            );

          })}

        </div>

        {/* Mobile */}

        <div className="grid gap-8 xl:hidden">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (

              <motion.div
                key={step.title}
                whileHover={{
                  scale: 1.02,
                }}
                className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-8"
              >

                <div
                  className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color}
                  flex items-center justify-center`}
                >
                  <Icon className="text-white" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {index + 1}. {step.title}
                </h3>

                <p className="mt-4 text-slate-300 leading-7">
                  {step.desc}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}