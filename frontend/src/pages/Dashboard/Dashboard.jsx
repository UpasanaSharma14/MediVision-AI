import DashboardLayout from "../../components/layout/DashboardLayout";
import HeroCard from "../../components/dashboard/HeroCard";
import UploadCard from "../../components/dashboard/UploadCard";
import StatsGrid from "../../components/dashboard/StatsGrid";
import AnalysisSection from "../../components/dashboard/AnalysisSection";
import RecentScans from "../../components/dashboard/RecentScans";
function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <HeroCard />
       <AnalysisSection />
        <StatsGrid />
        <RecentScans />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
