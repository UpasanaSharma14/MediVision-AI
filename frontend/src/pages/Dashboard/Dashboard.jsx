import DashboardLayout from "../../components/layout/DashboardLayout";
import HeroCard from "../../components/dashboard/HeroCard";
import StatsGrid from "../../components/dashboard/StatsGrid";
import ActivityChart from "../../components/dashboard/ActivityChart";
import AnalysisSection from "../../components/dashboard/AnalysisSection";

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-7xl mx-auto">
        <HeroCard />
        <StatsGrid />
        <ActivityChart />
        <AnalysisSection />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
