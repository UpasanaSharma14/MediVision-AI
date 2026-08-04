import {
  Bell,
  Search,
  User,
  Settings,
  History,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../../services/apiService";
import { getNotifications } from "../../utils/notifications";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const uploadedImage = localStorage.getItem("profileImage");

const profileImage = uploadedImage
  ? uploadedImage
  : `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || "User"
    )}&background=0891b2&color=ffffff&size=256`;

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

    console.log("User from API:", response.data.user);

setName(response.data.name);
setEmail(response.data.email);
  } catch (error) {
    console.error("Failed to fetch user:", error);
  }
};

  const pages = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Upload Scan", path: "/upload" },
    { name: "History", path: "/history" },
    { name: "Profile", path: "/profile" },
    { name: "Settings", path: "/settings" },
  ];

  const filteredPages = pages.filter((page) =>
    page.name.toLowerCase().includes(search.toLowerCase())
  );

  const [notifications, setNotifications] = useState(getNotifications());

  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-8">

      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Dashboard
        </h1>

        <p className="text-slate-500 dark:text-slate-300">
          Welcome back 👋
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowSearch(e.target.value.trim() !== "");
            }}
            onFocus={() => {
              if (search.trim() !== "") {
                setShowSearch(true);
              }
            }}
            onBlur={() => setTimeout(() => setShowSearch(false), 200)}
            className="w-72 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />

          {showSearch && search.trim() !== "" && (
            <div className="absolute mt-2 w-full rounded-xl border bg-white dark:bg-slate-800 shadow-xl z-50">

              {filteredPages.length > 0 ? (
                filteredPages.map((page) => (
                  <button
                    key={page.name}
                    onClick={() => {
                      navigate(page.path);
                      setShowSearch(false);
                      setSearch("");
                    }}
                    className="block w-full px-4 py-3 text-left hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-white"
                  >
                    {page.name}
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-slate-500">
                  No results found
                </p>
              )}

            </div>
          )}

        </div>

        {/* Notifications */}
        <div className="relative">

          <button
            onClick={() => setShowNotification(!showNotification)}
            className="relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            <Bell size={22} className="dark:text-white" />

            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              {notifications.filter((n) => !n.read).length}
            </span>

          </button>

          {showNotification && (
            <div className="absolute right-0 mt-3 w-80 rounded-2xl border bg-white dark:bg-slate-800 shadow-2xl z-50">

              <div className="border-b p-4 dark:border-slate-700">
                <h2 className="font-bold dark:text-white">
                  Notifications
                </h2>
              </div>

              {notifications.length === 0 ? (
                <div className="p-6 text-center text-slate-500 dark:text-slate-300">
                  No Notifications Yet 🎉
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    className="border-b px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-700"
                  >
                    <p className="font-semibold dark:text-white">
                      {item.title}
                    </p>

                    <p className="text-sm text-slate-500 dark:text-slate-300">
                      {item.time}
                    </p>
                  </div>
                ))
              )}

              <button
                onClick={() => {
                  const updated = notifications.map((n) => ({
                    ...n,
                    read: true,
                  }));

                  localStorage.setItem(
                    "notifications",
                    JSON.stringify(updated)
                  );

                  setNotifications(updated);
                  setShowNotification(false);
                }}
                className="w-full p-3 text-cyan-600 font-semibold hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Mark All as Read
              </button>

            </div>
          )}

        </div>

        {/* Profile */}
        <div className="relative">

          <img
            src={profileImage}
            alt="Profile"
            onClick={() => setShowMenu(!showMenu)}
            className="h-12 w-12 rounded-full border-2 border-cyan-500 cursor-pointer object-cover hover:scale-105 transition"
          />

          {showMenu && (
            <div className="absolute right-0 mt-3 w-64 rounded-2xl border bg-white dark:bg-slate-800 shadow-2xl z-50">

              <div className="border-b p-5 dark:border-slate-700">

                <img
                  src={profileImage}
                  alt="Profile"
                  className="mx-auto h-16 w-16 rounded-full object-cover"
                />

                <h2 className="mt-3 text-center font-bold dark:text-white">
                  {name}
                </h2>

                <p className="text-center text-sm text-slate-500 dark:text-slate-300">
                  {email}
                </p>

              </div>

              <button
                onClick={() => navigate("/profile")}
                className="flex w-full items-center gap-3 px-5 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-white"
              >
                <User size={18} />
                My Profile
              </button>

              <button
                onClick={() => navigate("/history")}
                className="flex w-full items-center gap-3 px-5 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-white"
              >
                <History size={18} />
                History
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="flex w-full items-center gap-3 px-5 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-white"
              >
                <Settings size={18} />
                Settings
              </button>

              <hr className="dark:border-slate-700" />

              <button
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("profileImage");
    localStorage.removeItem("notifications");

    navigate("/login");
  }}
  className="flex w-full items-center gap-3 px-5 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
>
  <LogOut size={18} />
  Logout
</button>
            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;