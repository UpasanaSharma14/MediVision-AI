import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  Moon,
  Bell,
  Lock,
  Save,
  User,
} from "lucide-react";
import api from "../../services/apiService";

function Settings() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const [notifications, setNotifications] = useState(true);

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

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto text-slate-800 dark:text-white">

        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Settings
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Manage your MediVision AI preferences.
        </p>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-8 space-y-8">

          {/* Account */}
          <div>

            <h2 className="text-xl font-semibold flex items-center gap-2">
              <User size={20} />
              Account
            </h2>

            <div className="mt-4 space-y-4">

              <input
                type="text"
                value={name}
                disabled
                className="w-full rounded-xl border p-3 bg-slate-100 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              />

              <input
                type="email"
                value={email}
                disabled
                className="w-full rounded-xl border p-3 bg-slate-100 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              />

            </div>

          </div>

          <hr />

          {/* Dark Mode */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <Moon className="text-slate-700 dark:text-white" />

              <div>

                <h3 className="font-semibold">
                  Dark Mode
                </h3>

                <p className="text-sm text-slate-500">
                  Enable dark appearance.
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => {
                const newValue = !darkMode;

                setDarkMode(newValue);

                localStorage.setItem("darkMode", newValue);

                if (newValue) {
                  document.documentElement.classList.add("dark");
                } else {
                  document.documentElement.classList.remove("dark");
                }
              }}
              className="w-5 h-5"
            />

          </div>

          <hr />

          {/* Notifications */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <Bell className="text-slate-700 dark:text-white" />

              <div>

                <h3 className="font-semibold">
                  Email Notifications
                </h3>

                <p className="text-sm text-slate-500">
                  Receive prediction updates.
                </p>

              </div>

            </div>

            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="w-5 h-5"
            />

          </div>

          <hr />

          {/* Password */}
          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <Lock className="text-slate-700 dark:text-white" />

              <div>

                <h3 className="font-semibold">
                  Password
                </h3>

                <p className="text-sm text-slate-500">
                  Change your account password.
                </p>

              </div>

            </div>

            <button className="bg-cyan-600 text-white px-5 py-2 rounded-xl hover:bg-cyan-700 transition">
              Change Password
            </button>

          </div>

          <div className="pt-4">

            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-cyan-600 text-white px-6 py-3 rounded-xl hover:bg-cyan-700 transition"
            >
              <Save size={18} />
              Save Settings
            </button>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Settings;