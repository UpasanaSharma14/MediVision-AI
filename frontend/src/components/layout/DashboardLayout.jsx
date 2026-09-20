import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useState } from "react";
function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar
  sidebarOpen={sidebarOpen}
  setSidebarOpen={setSidebarOpen}
/>

      <div className="flex-1 flex flex-col">
        <Navbar
  sidebarOpen={sidebarOpen}
  setSidebarOpen={setSidebarOpen}
/>

        <main className="flex-1 p-6 lg:p-10 overflow-y-auto bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;