function PatientForm() {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 shadow border border-slate-200 dark:border-slate-700 transition-colors duration-300">

      <h2 className="mb-5 text-xl font-semibold text-slate-800 dark:text-white">
        Patient Information
      </h2>

      <div className="space-y-4">

        {/* Patient Name */}
        <input
          type="text"
          placeholder="Patient Name"
          className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 p-3 outline-none focus:border-cyan-500 transition-colors duration-300"
        />

        {/* Age */}
        <input
          type="number"
          placeholder="Age"
          className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 p-3 outline-none focus:border-cyan-500 transition-colors duration-300"
        />

        {/* Gender */}
        <select
          className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white p-3 outline-none focus:border-cyan-500 transition-colors duration-300"
        >
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        {/* Symptoms */}
        <textarea
          rows="4"
          placeholder="Symptoms..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 p-3 outline-none focus:border-cyan-500 transition-colors duration-300"
        />

      </div>

    </div>
  );
}

export default PatientForm;