import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  History,
  User,
  Settings,
  Menu,
  FileText,
  BookOpen,
  HelpCircle,
} from "lucide-react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const menu = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "History",
      icon: History,
      path: "/history",
    },
    {
      title: "Patient Info",
      icon: FileText,
      path: "/patient-info",
    },
    {
      title: "Education",
      icon: BookOpen,
      path: "/education",
    },
    {
      title: "Help & FAQ",
      icon: HelpCircle,
      path: "/faq",
    },
    {
      title: "Profile",
      icon: User,
      path: "/profile",
    },
    {
      title: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  return (
    <aside
      className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${
        sidebarOpen ? "w-72" : "w-20"
      }`}
    >
      <div
        className={`flex items-center ${
          sidebarOpen ? "justify-between" : "justify-center"
        } p-6`}
      >
        {sidebarOpen && (
          <h1 className="text-2xl font-bold text-cyan-500">MediVision AI</h1>
        )}

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-lg p-2 hover:bg-slate-800 transition"
        >
          <Menu size={28} />
        </button>
      </div>

      <nav className="space-y-2 p-4 flex-1 overflow-y-auto">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center ${
                  sidebarOpen ? "justify-start gap-4" : "justify-center"
                } rounded-xl p-4 transition-all duration-300 ${
                  isActive
                    ? "bg-cyan-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              <Icon size={22} />
              {sidebarOpen && <span className="whitespace-nowrap">{item.title}</span>}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;