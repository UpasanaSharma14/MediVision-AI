export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">

      <div className="max-w-7xl mx-auto flex justify-between">

        <div>

          <h2 className="text-3xl font-bold text-cyan-500">
            MediVision AI
          </h2>

          <p className="mt-3 text-slate-400">
            AI Powered Chest X-ray Diagnosis
          </p>

        </div>

        <div className="space-y-3">

          <p>Care</p>
          <p>Health</p>
          <p>Wellness</p>

        </div>

      </div>

    </footer>
  );
}