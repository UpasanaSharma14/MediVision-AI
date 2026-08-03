import { motion } from "framer-motion";
import {
  BrainCircuit,
  ShieldCheck,
  Activity,
  HeartPulse,
  CheckCircle,
  Sparkles,
  Stethoscope,
} from "lucide-react";

export default function About() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-950 py-10">

      {/* Background Glow */}

      <div className="absolute -left-40 -top-20 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-[180px]" />

      <div className="absolute right-0 bottom-0 h-[550px] w-[550px] rounded-full bg-blue-500/20 blur-[200px]" />

      <div className="relative max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
           className="relative self-start"
          >

            {/* Floating Badge */}

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute top-6 left-6 z-30 rounded-full bg-cyan-500 px-5 py-3 text-white font-semibold shadow-2xl"
            >
              🩺 AI Powered Diagnosis
            </motion.div>

            {/* Doctor Image */}

            <motion.img
  src="/images/about-doctor.jpg"
  alt="Doctor"
  className="w-full h-[650px] object-cover object-top rounded-[35px] border border-cyan-400/20 shadow-[0_25px_80px_rgba(34,211,238,0.35)]"
  animate={{
    y: [0, -8, 0],
    scale: [1, 1.02, 1],
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
  }}
/>
            {/* Floating Accuracy Card */}

            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
             className="absolute bottom-6 left-6 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-2xl border border-cyan-400/20 p-6 shadow-[0_20px_60px_rgba(34,211,238,0.35)]"
            >

              <div className="flex items-center gap-3">

                <Activity className="text-cyan-300" />

                <span className="text-white font-semibold">
                  Live AI Analysis
                </span>

              </div>

              <h2 className="mt-3 text-4xl font-bold text-white">
                99.2%
              </h2>

              <p className="mt-2 text-cyan-200">
                Detection Accuracy
              </p>

            </motion.div>

          </motion.div>

          {/* RIGHT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-cyan-300 font-semibold tracking-widest">
              <Sparkles size={18} />
              ABOUT MEDIVISION AI
            </span>

            <h2 className="mt-7 text-5xl lg:text-6xl font-extrabold leading-tight text-white">
              Revolutionizing
              <span className="block text-cyan-400">
                Medical Imaging
              </span>
              Through Intelligent AI
            </h2>

            <p className="mt-8 text-lg leading-9 text-slate-300">
              MediVision AI is an advanced healthcare platform built to
              assist clinicians, researchers and students in detecting
              pneumonia from chest X-rays using state-of-the-art deep
              learning technology.

              <br />
              <br />

              Our platform combines artificial intelligence with
              medical expertise to deliver rapid predictions,
              confidence scores and downloadable reports that help
              improve diagnostic workflows.
            </p>

            {/* Features */}

            <div className="mt-10 space-y-5">

              {[
                "Advanced ResNet50 Deep Learning Model",
                "Real-time Chest X-ray Analysis",
                "99.2% AI Prediction Accuracy",
                "Secure JWT Authentication",
                "Downloadable Medical Reports",
              ].map((item) => (

                <motion.div
                  key={item}
                  whileHover={{
                    x: 8,
                  }}
                  className="flex items-center gap-4"
                >

                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">

                    <CheckCircle
                      className="text-cyan-300"
                      size={22}
                    />

                  </div>

                  <span className="text-slate-200 text-lg">
                    {item}
                  </span>

                </motion.div>

              ))}

            </div>

            {/* Statistics */}

            <div className="mt-14 grid grid-cols-3 gap-6">

              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.05,
                }}
                className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-6 text-center"
              >

                <HeartPulse
                  className="mx-auto text-red-400"
                  size={34}
                />

                <h2 className="mt-4 text-4xl font-bold text-white">
                  99.2%
                </h2>

                <p className="mt-2 text-slate-300">
                  Accuracy
                </p>

              </motion.div>

              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.05,
                }}
                className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-6 text-center"
              >

                <BrainCircuit
                  className="mx-auto text-cyan-400"
                  size={34}
                />

                <h2 className="mt-4 text-4xl font-bold text-white">
                  AI
                </h2>

                <p className="mt-2 text-slate-300">
                  Powered
                </p>

              </motion.div>

              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.05,
                }}
                className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 p-6 text-center"
              >

                <ShieldCheck
                  className="mx-auto text-green-400"
                  size={34}
                />

                <h2 className="mt-4 text-4xl font-bold text-white">
                  100%
                </h2>

                <p className="mt-2 text-slate-300">
                  Secure
                </p>

              </motion.div>

            </div>

            {/* Trust Card */}

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.3,
              }}
              className="mt-14 rounded-[32px] bg-gradient-to-r from-cyan-500/15 to-blue-500/15 backdrop-blur-xl border border-cyan-400/20 p-8"
            >

              <div className="flex items-center gap-5">

                <div className="w-16 h-16 rounded-full bg-cyan-500 flex items-center justify-center">

                  <Stethoscope
                    className="text-white"
                    size={30}
                  />

                </div>

                <div>

                  <h3 className="text-2xl font-bold text-white">
                    Trusted AI Healthcare Platform
                  </h3>

                  <p className="mt-2 text-slate-300 leading-7">
                    Empowering clinicians, researchers and students
                    with secure, explainable and AI-assisted diagnosis
                    for faster and smarter healthcare decisions.
                  </p>

                </div>

              </div>

            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}