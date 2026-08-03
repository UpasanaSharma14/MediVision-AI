import { Bell, Search } from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500">
          Welcome back 👋
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-xl border border-slate-200 py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <button className="relative rounded-xl bg-white p-3 shadow border border-slate-200">
          <Bell size={22} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="h-12 w-12 rounded-full border-2 border-cyan-500"
        />
      </div>
    </header>
  );
}

export default Navbar;