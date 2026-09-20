import DashboardLayout from "../../components/layout/DashboardLayout";
import HeroCard from "../../components/dashboard/HeroCard";
import StatsGrid from "../../components/dashboard/StatsGrid";
import TrendsChart from "../../components/dashboard/TrendsChart";
import AnalysisSection from "../../components/dashboard/AnalysisSection";

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        <HeroCard />
        
        {/* Distinct Dashboard Frame */}
        <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-xl p-6 lg:p-10 border border-slate-200 dark:border-slate-800 space-y-10">
          
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              Workspace Overview
            </h2>
            <p className="text-slate-500 mt-1">
              Your analytics and active scan tools
            </p>
          </div>

          <StatsGrid />
          
          <div className="grid lg:grid-cols-1 gap-8">
            <TrendsChart />
          </div>
          
          <AnalysisSection />

        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
