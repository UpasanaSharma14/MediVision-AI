import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Upload,
  History,
  User,
  Settings,
  BarChart3,
  BrainCircuit,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import profile from "../../assets/profile.jpeg";
import api from "../../services/apiService";

const menu = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Upload Scan",
    icon: Upload,
    path: "/upload",
  },
  {
    name: "History",
    icon: History,
    path: "/history",
  },
  {
    name: "Analytics",
    icon: BarChart3,
    path: "/analytics",
  },
  {
    name: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

function Sidebar() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setName(response.data.name);
      setEmail(response.data.email);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  return (
    <aside className="w-80 min-h-screen bg-slate-950 text-white flex flex-col border-r border-slate-800">

      {/* Logo */}
      <div className="px-6 py-8 border-b border-slate-800">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg">
            <BrainCircuit size={30} className="text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              MediVision AI
            </h1>

            <p className="text-sm text-slate-400">
              Pneumonia Detection Platform
            </p>
          </div>

        </div>

      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-8 px-4">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-2xl px-5 py-4 mb-3 transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xl"
                    : "text-slate-300 hover:bg-slate-800 hover:translate-x-2 hover:text-cyan-400"
                }`
              }
            >
              <Icon
                size={22}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              <span className="text-lg font-medium">
                {item.name}
              </span>
            </NavLink>
          );
        })}

      </nav>

      {/* Storage Card */}
      <div className="mx-5 mb-6 rounded-2xl bg-slate-900 p-5">

        <div className="flex justify-between text-sm">

          <span className="text-slate-400">
            Storage
          </span>

          <span className="font-semibold">
            78%
          </span>

        </div>

        <div className="mt-3 h-2 rounded-full bg-slate-700">

          <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"></div>

        </div>

      </div>

      {/* User Card */}
      <div className="border-t border-slate-800 p-5">

        <div className="flex items-center gap-4">

          <img
            src={profile}
            alt="Profile"
            className="h-14 w-14 rounded-full border-2 border-cyan-500 object-cover"
          />

          <div>

            <h3 className="font-semibold text-lg">
              {name}
            </h3>

            <p className="text-sm text-slate-400">
              {email}
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;