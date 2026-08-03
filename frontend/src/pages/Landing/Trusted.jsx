import {
  Atom,
  Database,
  Brain,
  Server,
  Code2,
  Cpu,
} from "lucide-react";

const tech = [
  {
    icon: <Atom size={42} />,
    title: "React",
    desc: "Modern Frontend",
  },
  {
    icon: <Server size={42} />,
    title: "FastAPI",
    desc: "Backend API",
  },
  {
    icon: <Brain size={42} />,
    title: "PyTorch",
    desc: "Deep Learning",
  },
  {
    icon: <Cpu size={42} />,
    title: "ResNet50",
    desc: "AI Model",
  },
  {
    icon: <Database size={42} />,
    title: "PostgreSQL",
    desc: "Database",
  },
  {
    icon: <Code2 size={42} />,
    title: "Tailwind",
    desc: "UI Design",
  },
];

function Trusted() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-cyan-600 font-semibold uppercase tracking-widest">
            TECHNOLOGY STACK
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Powered by Modern AI Technologies
          </h2>

          <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
            MediVision AI combines cutting-edge deep learning,
            secure backend architecture, and a modern frontend
            to deliver intelligent medical image analysis.
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-20">

          {tech.map((item) => (
            <div
              key={item.title}
              className="
                rounded-3xl
                border
                border-slate-200
                bg-white
                p-8
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-2
                transition
                duration-300
                text-center
              "
            >
              <div className="text-cyan-600 flex justify-center">
                {item.icon}
              </div>

              <h3 className="mt-5 font-bold text-lg">
                {item.title}
              </h3>

              <p className="mt-2 text-slate-500 text-sm">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Trusted;