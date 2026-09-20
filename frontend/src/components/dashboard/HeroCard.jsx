import { CheckCircle } from "lucide-react";

const hour = new Date().getHours();

let greeting = "";

if (hour < 12) {
  greeting = "Good Morning";
} else if (hour < 17) {
  greeting = "Good Afternoon";
} else {
  greeting = "Good Evening";
}

function HeroCard() {
  return (
    <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm p-10 transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>

          <h2 className="text-4xl font-bold text-slate-800 dark:text-white">
            {greeting}
          </h2>

          <h1 className="mt-4 text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            AI-powered
            <br />
            Chest X-ray Analysis
          </h1>

          <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 leading-8">
            Analyze chest X-rays using deep learning to assist clinicians
            in detecting pneumonia with confidence scores in seconds.
          </p>


          <div className="flex flex-wrap gap-6 mt-10 text-sm text-slate-600 dark:text-slate-300">

            <span className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-500" />
             Early Detection
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-500" />
               High Precision AI
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-500" />
              Secure Healthcare
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={16} className="text-green-500" />
              Instant Results
            </span>

          </div>

        </div>

        {/* Right */}
        <div className="flex justify-center">

          <img
            src="/images/hero-xray.png"
            alt="Chest X-ray"
            className="w-full max-w-sm rounded-2xl shadow-xl"
          />

        </div>

      </div>
    </section>
  );
}

export default HeroCard;