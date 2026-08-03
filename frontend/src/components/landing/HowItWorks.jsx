const steps = [
  "Upload X-ray",
  "AI Analysis",
  "Prediction",
  "Download Report",
];

export default function HowItWorks() {
  return (
    <section className="py-24">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          {steps.map((step, index) => (

            <div
              key={step}
              className="text-center"
            >

              <div className="w-20 h-20 rounded-full bg-cyan-600 text-white flex items-center justify-center mx-auto text-3xl font-bold">

                {index + 1}

              </div>

              <h3 className="mt-8 text-xl font-bold">
                {step}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}