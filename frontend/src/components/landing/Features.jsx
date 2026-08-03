import {
  Brain,
  ShieldCheck,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Deep Learning",
    desc: "ResNet50 powered chest X-ray diagnosis.",
  },
  {
    icon: Clock,
    title: "Fast Prediction",
    desc: "Results within seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Secure",
    desc: "JWT Authentication and encrypted data.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center">
          Why MediVision AI?
        </h2>

        <p className="text-center text-slate-500 mt-5">
          Modern AI powered diagnosis platform.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-20">

          {features.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
              >

                <Icon
                  className="text-cyan-600"
                  size={45}
                />

                <h3 className="text-2xl font-bold mt-8">
                  {item.title}
                </h3>

                <p className="text-slate-500 mt-4">
                  {item.desc}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}