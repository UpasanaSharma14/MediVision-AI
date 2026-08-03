import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Brain,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import heroImage from "../../assets/images/hero-doctor.png";

function Hero() {
  const navigate = useNavigate();

  const scrollToDemo = () => {
    const section = document.getElementById("ai-demo");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#eefbff] via-[#f8fdff] to-[#ffffff] pt-24 pb-24">
      {/* Background Blobs */}

      {/* Background Decorations */}

<div className="absolute inset-0 overflow-hidden">

  {/* Left Glow */}
  <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-cyan-300/30 blur-[170px]" />

  {/* Right Glow */}
  <div className="absolute top-10 right-0 w-[500px] h-[500px] rounded-full bg-sky-300/30 blur-[180px]" />

  {/* Bottom Glow */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] h-[260px] rounded-full bg-cyan-200/40 blur-[120px]" />

  {/* Floating Glow */}
  <div className="absolute top-36 left-1/3 w-36 h-36 rounded-full bg-cyan-200/30 blur-3xl" />

  <div className="absolute bottom-32 right-1/4 w-44 h-44 rounded-full bg-blue-200/30 blur-3xl" />

</div>
<div
  className="absolute inset-0 opacity-[0.05]"
  style={{
    backgroundImage: `
      linear-gradient(to right,#0891b2 1px,transparent 1px),
      linear-gradient(to bottom,#0891b2 1px,transparent 1px)
    `,
    backgroundSize: "60px 60px",
  }}
/>
      <div className="relative max-w-7xl mx-auto px-8">
<div className="absolute top-24 left-24 w-3 h-3 rounded-full bg-cyan-500 animate-pulse"></div>

<div className="absolute top-60 left-44 w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>

<div className="absolute top-44 right-60 w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>

<div className="absolute bottom-36 right-36 w-2 h-2 rounded-full bg-sky-500 animate-ping"></div>
        <div className="grid lg:grid-cols-2 gap-24 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">

              AI-Powered

              <br />

              <span className="text-cyan-600">
                Chest X-ray Analysis
              </span>

              <br />

              Detect Pneumonia

              <br />

              with Confidence

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">

              Early Pneumonia Detection powered by Artificial Intelligence.

            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap gap-6">

              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-3 rounded-2xl bg-cyan-600 px-10 py-5 text-xl font-semibold text-white shadow-lg hover:bg-cyan-700 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                Start Free
                <ArrowRight size={24} />
              </button>

              <button
                onClick={scrollToDemo}
                className="flex items-center gap-3 rounded-2xl border border-slate-300 bg-white px-10 py-5 text-xl font-semibold text-slate-900 shadow-md hover:bg-slate-50 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <Play size={22} />
                Watch Demo
              </button>

            </div>

            {/* Stats */}

            <div className="mt-12">

              <p className="text-slate-500 font-medium">

                ⭐⭐⭐⭐⭐ Trusted by Students & Researchers

              </p>

              <div className="mt-8 flex justify-between max-w-xl">

                <div>

                  <h2 className="text-4xl font-bold text-cyan-600">
                    99.2%
                  </h2>

                  <p className="text-slate-500">
                    Accuracy
                  </p>

                </div>

                <div>

                  <h2 className="text-4xl font-bold text-cyan-600">
                    5000+
                  </h2>

                  <p className="text-slate-500">
                    X-rays
                  </p>

                </div>

                <div>

                  <h2 className="text-4xl font-bold text-cyan-600">
                    &lt;2 sec
                  </h2>

                  <p className="text-slate-500">
                    Analysis
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* RIGHT */}

         <motion.div
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="relative flex justify-center items-start pt-2"
>
<div className="absolute w-[620px] h-[620px] rounded-full bg-cyan-300/20 blur-[120px]" />
            <motion.img
  src={heroImage}
  alt="Doctor"
  className="
    w-[620px]
    -mt-16
    rounded-[36px]
    shadow-[0_30px_80px_rgba(0,0,0,0.18)]
    border
    border-cyan-100
    relative
    z-10
  "
  animate={{ y: [0, -10, 0] }}
  transition={{
    duration: 5,
    repeat: Infinity,
  }}
/>

            {/* Accuracy */}

            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -left-8 top-16 z-20 bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-xl"
            >

              <div className="flex items-center gap-2">

                <Brain className="text-cyan-600" />

                <span className="font-semibold">
               Prediction Accuracy
                </span>

              </div>

              <h2 className="mt-3 text-3xl font-bold">
                99.2%
              </h2>

            </motion.div>

            {/* Secure */}

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="absolute -right-8 top-2 z-20 bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-xl"
            >

              <div className="flex items-center gap-2">

                <ShieldCheck className="text-green-600" />

                <span className="font-semibold">
                  
                  Privacy First
                </span>

              </div>

              <p className="mt-3 text-slate-500">
               Encrypted & Secure
              </p>

            </motion.div>

            {/* Model */}

            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
              className="absolute left-45 bottom-0 z-20 bg-white/90 backdrop-blur-xl rounded-2xl p-5 shadow-xl"
            >

              <div className="flex items-center gap-2">

                <Activity className="text-orange-500" />

                <span className="font-semibold">
                Analysis Time
                </span>

              </div>

              <h2 className="mt-2 text-2xl font-bold">
                2.3s
              </h2>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;