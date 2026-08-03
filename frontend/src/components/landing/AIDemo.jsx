import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UploadCloud,
  BrainCircuit,
  Activity,
  CheckCircle2,
} from "lucide-react";

const steps = [
  "Uploading Chest X-ray...",
  "Preprocessing Image...",
  "Extracting Lung Features...",
  "Running ResNet50 Model...",
  "Generating AI Prediction...",
];

export default function AIDemo() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    startDemo();
  }, []);

  const startDemo = () => {
    setCurrentStep(0);
    setCompleted(false);

    let step = 0;

    const interval = setInterval(() => {
      step++;

      if (step >= steps.length) {
        clearInterval(interval);

        setCompleted(true);

        setTimeout(() => {
          startDemo();
        }, 2500);

      } else {
        setCurrentStep(step);
      }

    }, 1000);
  };

  return (
    <section
      id="ai-demo"
      className="py-24 bg-slate-900 relative overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -top-32 left-1/3 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-20"
        >

          <span className="text-cyan-400 font-semibold uppercase tracking-[4px]">
            Live AI Demo
          </span>

          <h2 className="text-5xl font-bold mt-5 text-white">
            Watch MediVision AI Analyze an X-ray
          </h2>

          <p className="mt-6 text-slate-300 max-w-3xl mx-auto text-lg">
            Experience the complete AI pipeline—from image upload to
            pneumonia prediction—in just a few seconds.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Upload */}

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-slate-800 p-8 shadow-xl border border-slate-700"
          >

            <UploadCloud
              size={65}
              className="text-cyan-400"
            />

            <h3 className="mt-6 text-2xl font-bold text-white">
              Upload Chest X-ray
            </h3>

            <p className="mt-3 text-slate-400">
              JPG • PNG • JPEG
            </p>

          </motion.div>

          {/* Processing */}

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-slate-800 p-8 shadow-xl border border-slate-700"
          >

            <BrainCircuit
              size={60}
              className="text-cyan-400 mb-6"
            />

            <h3 className="text-2xl font-bold text-white mb-8">
              AI Processing
            </h3>

            <div className="w-full h-3 rounded-full bg-slate-700 overflow-hidden">

              <motion.div
                className="h-full bg-cyan-500"
                animate={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
                transition={{
                  duration: .6,
                }}
              />

            </div>

            <div className="mt-8 space-y-4">

              {steps.map((step, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3"
                >

                  <div
                    className={`w-4 h-4 rounded-full ${
                      index <= currentStep
                        ? "bg-cyan-400"
                        : "bg-slate-600"
                    }`}
                  />

                  <span
                    className={`${
                      index <= currentStep
                        ? "text-white"
                        : "text-slate-500"
                    }`}
                  >
                    {step}
                  </span>

                </div>

              ))}

            </div>

          </motion.div>

          {/* Result */}

          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl bg-white p-8 shadow-2xl"
          >

            <CheckCircle2
              size={60}
              className="text-green-500 mb-6"
            />

            <h3 className="text-2xl font-bold">
              Prediction
            </h3>

            {!completed ? (

              <div className="mt-12 flex flex-col items-center">

                <Activity
                  size={55}
                  className="text-cyan-500 animate-pulse"
                />

                <p className="mt-6 text-slate-500">
                  AI is analyzing...
                </p>

              </div>

            ) : (

              <motion.div
                initial={{
                  scale: .8,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
              >

                <h2 className="mt-8 text-4xl font-bold text-red-500">
                  Pneumonia
                </h2>

                <div className="mt-8 space-y-4">

                  <div className="flex justify-between">

                    <span>Confidence</span>

                    <span className="font-bold">
                      99.2%
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span>AI Model</span>

                    <span className="font-bold">
                      ResNet50
                    </span>

                  </div>

                  <div className="flex justify-between">

                    <span>Analysis Time</span>

                    <span className="font-bold">
                      1.8 sec
                    </span>

                  </div>

                </div>

              </motion.div>

            )}

          </motion.div>

        </div>

      </div>

    </section>
  );
}