function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-slate-800 dark:text-white text-lg font-bold tracking-wide">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {value}
          </h2>

        </div>

        <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-slate-700 flex items-center justify-center transition-colors duration-300">
          {icon}
        </div>

      </div>

    </div>
  );
}

export default StatCard;