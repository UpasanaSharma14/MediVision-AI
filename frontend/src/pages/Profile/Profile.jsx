import { useState, useEffect } from "react";
import {
  Camera,
  Mail,
  User as UserIcon,
  Save,
  Shield,
  LogOut,
  Activity,
  Heart,
  Settings as SettingsIcon,
  Bell
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../services/apiService";
import { useTheme } from "../../context/ThemeContext";

function Profile() {
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState("account");

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("profileImage") || "/images/default-avatar.png"
  );

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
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
      console.error("Failed to fetch profile:", error);
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("profileImage", reader.result);
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Banner and Avatar Header */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="h-48 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 relative">
            <div className="absolute inset-0 bg-white/10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
          </div>
          
          <div className="px-8 pb-8 relative">
            <div className="flex flex-col md:flex-row gap-6 items-end -mt-16 mb-8">
              <div className="relative group shrink-0">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 object-cover shadow-lg bg-slate-100"
                />
                <label className="absolute bottom-1 right-1 bg-cyan-600 p-2.5 rounded-full cursor-pointer hover:bg-cyan-700 transition-colors shadow-md group-hover:scale-110">
                  <Camera size={18} className="text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageChange}
                  />
                </label>
              </div>
              
              <div className="flex-1 pb-2">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                  {name || "User"}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-2 mt-1">
                  <Mail size={16} /> {email || "user@example.com"}
                </p>
              </div>
              
              <div className="flex gap-3 pb-2 w-full md:w-auto">
                <button
                  onClick={handleSave}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-cyan-600 text-white px-6 py-2.5 rounded-xl hover:bg-cyan-700 font-semibold transition"
                >
                  <Save size={18} /> Save
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 text-red-600 dark:text-red-400 px-6 py-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 font-semibold transition"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                    <Activity size={20} />
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Scans</p>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">24</h3>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-lg text-green-600 dark:text-green-400">
                    <Shield size={20} />
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Accuracy</p>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">98.5%</h3>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                    <Heart size={20} />
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Status</p>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Healthy</h3>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg text-orange-600 dark:text-orange-400">
                    <SettingsIcon size={20} />
                  </div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Plan</p>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Pro</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation & Content */}
        <div className="grid md:grid-cols-4 gap-6">
          
          <div className="md:col-span-1 space-y-2">
            <button
              onClick={() => setActiveTab("account")}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-medium transition-colors ${
                activeTab === "account" 
                  ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/20" 
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent dark:border-slate-800"
              }`}
            >
              <UserIcon size={20} /> Account Details
            </button>
            <button
              onClick={() => setActiveTab("preferences")}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-medium transition-colors ${
                activeTab === "preferences" 
                  ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/20" 
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent dark:border-slate-800"
              }`}
            >
              <SettingsIcon size={20} /> Preferences
            </button>
            <button
              onClick={() => setActiveTab("notifications")}
              className={`w-full flex items-center gap-3 px-5 py-3.5 rounded-2xl font-medium transition-colors ${
                activeTab === "notifications" 
                  ? "bg-cyan-600 text-white shadow-md shadow-cyan-600/20" 
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent dark:border-slate-800"
              }`}
            >
              <Bell size={20} /> Notifications
            </button>
          </div>

          <div className="md:col-span-3">
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 min-h-[400px]">
              
              {activeTab === "account" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Account Details</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage your basic profile information.</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-shadow"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        disabled
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 cursor-not-allowed"
                      />
                      <p className="text-xs text-slate-400 mt-2">Email address cannot be changed directly.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "preferences" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">App Preferences</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Customize your experience on the platform.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <h4 className="font-semibold text-slate-800 dark:text-white">Dark Mode</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Toggle dark mode appearance.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked={theme === "dark"} onChange={toggleTheme} />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-cyan-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <h4 className="font-semibold text-slate-800 dark:text-white">Auto-Analysis</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Automatically analyze scans after upload.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-cyan-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Notification Settings</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Control how you receive alerts.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <h4 className="font-semibold text-slate-800 dark:text-white">Email Alerts</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Receive analysis results via email.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-cyan-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                      <div>
                        <h4 className="font-semibold text-slate-800 dark:text-white">Push Notifications</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Enable in-app push notifications.</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-cyan-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Profile;