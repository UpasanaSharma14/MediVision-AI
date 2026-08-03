import { Brain, Activity, Clock, ShieldCheck } from "lucide-react";

const stats = [
  {
    icon: Brain,
    value: "99.2%",
    title: "AI Accuracy",
  },
  {
    icon: Activity,
    value: "50K+",
    title: "Scans Analyzed",
  },
  {
    icon: Clock,
    value: "1.2 sec",
    title: "Average Time",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    title: "Secure Reports",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-8">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-3xl bg-white shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition"
            >
              <Icon className="text-cyan-600" size={40} />

              <h1 className="text-4xl font-bold mt-5">
                {item.value}
              </h1>

              <p className="text-slate-500 mt-2">
                {item.title}
              </p>

            </div>
          );
        })}

      </div>
    </section>
  );
}