import DashboardLayout from "../../components/layout/DashboardLayout";
import { Info, Activity, ShieldCheck, HeartPulse } from "lucide-react";

function Education() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto py-8 space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white">
            Understanding Pneumonia
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Learn about the causes, recovery process, and how you can protect yourself and your loved ones from respiratory illnesses.
          </p>
        </div>

        {/* Section: Causes */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl shadow p-8 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl">
              <Info size={28} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Causes of Pneumonia</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            Pneumonia is an infection that inflames the air sacs in one or both lungs. The air sacs may fill with fluid or pus, causing cough with phlegm or pus, fever, chills, and difficulty breathing. A variety of organisms, including bacteria, viruses and fungi, can cause pneumonia.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
            <li><strong className="text-slate-800 dark:text-slate-100">Bacterial:</strong> The most common cause of bacterial pneumonia in the U.S. is Streptococcus pneumoniae.</li>
            <li><strong className="text-slate-800 dark:text-slate-100">Viral:</strong> Some of the viruses that cause colds and the flu can cause pneumonia. Viruses are the most common cause of pneumonia in children younger than 5 years.</li>
            <li><strong className="text-slate-800 dark:text-slate-100">Fungal:</strong> This type of pneumonia is most common in people with chronic health problems or weakened immune systems, and in people who have inhaled large doses of the organisms.</li>
          </ul>
        </section>

        {/* Section: Recovery */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl shadow p-8 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-2xl">
              <Activity size={28} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">The Recovery Process</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            Recovery time depends on the type of pneumonia, your age, and your overall health. Most healthy people recover from pneumonia in one to three weeks, but pneumonia can be a life-threatening condition.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl">
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">Rest & Hydration</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Get plenty of rest and drink lots of fluids to help loosen secretions and bring up phlegm.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl">
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">Medication</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Take all medications exactly as prescribed by your doctor. If you are prescribed antibiotics, take them until they are gone.</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl md:col-span-2">
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">Follow-up Care</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">Keep all of your follow-up appointments. Your doctor may want to take another chest X-ray to make sure your lungs are clear.</p>
            </div>
          </div>
        </section>

        {/* Section: Protection & Cure */}
        <section className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-3xl shadow p-8 text-white">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm">
              <ShieldCheck size={28} />
            </div>
            <h2 className="text-2xl font-bold">Protection & Prevention</h2>
          </div>
          <p className="text-cyan-50 leading-relaxed mb-6">
            While not all types of pneumonia are preventable, you can take several steps to reduce your risk of contracting the disease and experiencing severe symptoms.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm">
              <HeartPulse className="mb-3 text-cyan-200" size={24} />
              <h3 className="font-bold mb-2">Vaccination</h3>
              <p className="text-sm text-cyan-100">Get vaccinated. Vaccines are available to prevent infection by some of the bacteria and viruses that can cause pneumonia.</p>
            </div>
            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm">
              <HeartPulse className="mb-3 text-cyan-200" size={24} />
              <h3 className="font-bold mb-2">Good Hygiene</h3>
              <p className="text-sm text-cyan-100">Wash your hands regularly or use an alcohol-based hand sanitizer to protect yourself against respiratory infections.</p>
            </div>
            <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm">
              <HeartPulse className="mb-3 text-cyan-200" size={24} />
              <h3 className="font-bold mb-2">Healthy Lifestyle</h3>
              <p className="text-sm text-cyan-100">Keep your immune system strong by getting enough sleep, exercising regularly, and eating a healthy diet.</p>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default Education;
