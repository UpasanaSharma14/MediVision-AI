import { useState, useEffect } from "react";
import {
  Camera,
  Mail,
  User,
  Save,
  Shield,
  LogOut,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../services/apiService";

function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("profileImage") ||
      "/images/default-avatar.png"
  );

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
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
  };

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
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 p-10 transition-colors duration-300">

        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow-xl overflow-hidden transition-colors duration-300">

          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-600 to-blue-700 h-44 relative">

            <div className="absolute left-10 bottom-[-55px]">

              <img
                src={profileImage}
                alt="Profile"
                className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-lg"
              />

              <label className="absolute bottom-2 right-2 bg-cyan-600 p-2 rounded-full cursor-pointer hover:bg-cyan-700">

                <Camera size={18} color="white" />

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />

              </label>

            </div>

          </div>

          {/* Body */}
          <div className="pt-20 px-10 pb-10">

            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
              My Profile
            </h2>

            <p className="text-slate-500 dark:text-slate-300 mb-8">
              Manage your personal information
            </p>

            <div className="grid md:grid-cols-2 gap-8">

              {/* Name */}
              <div>

                <label className="font-semibold flex items-center gap-2 mb-2 text-slate-800 dark:text-white">
                  <User size={18} />
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-xl p-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                />

              </div>

              {/* Email */}
              <div>

                <label className="font-semibold flex items-center gap-2 mb-2 text-slate-800 dark:text-white">
                  <Mail size={18} />
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full border border-slate-300 dark:border-slate-600 rounded-xl p-4 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white"
                />

              </div>

            </div>

            {/* Account Info */}
            <div className="grid md:grid-cols-3 gap-6 mt-10">

              <div className="bg-cyan-50 dark:bg-slate-800 rounded-2xl p-6 text-center">

                <Shield
                  className="mx-auto text-cyan-600"
                  size={40}
                />

                <h3 className="mt-3 font-bold text-slate-800 dark:text-white">
                  Account Status
                </h3>

                <p className="text-cyan-600 dark:text-cyan-400 font-semibold">
                  Active
                </p>

              </div>

              <div className="bg-blue-50 dark:bg-slate-800 rounded-2xl p-6 text-center">

                <h1 className="text-4xl font-bold text-blue-700">
                  12
                </h1>

                <p className="text-slate-600 dark:text-slate-300">
                  Total Scans
                </p>

              </div>

              <div className="bg-green-50 dark:bg-slate-800 rounded-2xl p-6 text-center">

                <h1 className="text-4xl font-bold text-green-700">
                  96%
                </h1>

                <p className="text-slate-600 dark:text-slate-300">
                  Prediction Accuracy
                </p>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-cyan-600 text-white px-6 py-3 rounded-xl hover:bg-cyan-700"
              >
                <Save size={18} />
                Save Changes
              </button>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700"
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default Profile;