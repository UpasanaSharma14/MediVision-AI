import {
  Bell,
  Search,
  User,
  Settings,
  History,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import api from "../../services/apiService";
import { useNotifications } from "../../context/NotificationsContext";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";

function Navbar() {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  const notificationRef = useRef();
  const profileRef = useRef();

  useOnClickOutside(notificationRef, () => setShowNotification(false));
  useOnClickOutside(profileRef, () => setShowMenu(false));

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

  async function fetchUser() {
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

  const { notifications, markAllAsRead } = useNotifications();

  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-8">

      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Dashboard
        </h1>

        <p className="text-slate-500 dark:text-slate-300 mt-1">
          Welcome back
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
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotification(!showNotification)}
            className="relative rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            <Bell size={22} className="text-slate-600 dark:text-white" />
            {notifications.filter((n) => !n.read).length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white shadow-sm">
                {notifications.filter((n) => !n.read).length}
              </span>
            )}
          </button>

          {/* Framer Motion for Dropdown */}
          {showNotification && (
            <div className="absolute right-0 mt-3 w-80 z-50">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between">
                  <h2 className="font-bold text-slate-800 dark:text-white">
                    Notifications
                  </h2>
                  <span className="text-xs bg-cyan-100 text-cyan-800 px-2 py-1 rounded-full font-semibold">
                    {notifications.filter((n) => !n.read).length} New
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                      <Bell className="mx-auto mb-2 opacity-20" size={32} />
                      <p>You're all caught up!</p>
                    </div>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`p-4 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${!item.read ? (item.type === 'success' ? 'bg-emerald-50/50 dark:bg-emerald-900/10' : 'bg-cyan-50/50 dark:bg-cyan-900/10') : ''}`}
                      >
                        <p className={`font-semibold text-sm ${!item.read ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}`}>
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {item.message}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-medium">
                          {item.time}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {notifications.length > 0 && (
                  <button
                    onClick={() => {
                      markAllAsRead();
                      setTimeout(() => setShowNotification(false), 300);
                    }}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border-t border-slate-200 dark:border-slate-700"
                  >
                    Mark All as Read
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>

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