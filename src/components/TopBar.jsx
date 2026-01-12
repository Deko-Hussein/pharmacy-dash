import { Search, Globe, MessageSquare, Bell } from "lucide-react";

export default function TopBar() {
  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between gap-4">

        {/* LEFT SIDE */}
        <div className="flex flex-col gap-2">
          {/* Search */}
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search anything"
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm"
            />
          </div>

          <p className="text-sm text-gray-500">
            Welcome to DashLite Dashboard Template.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-5">

          <Globe className="w-5 h-5 text-gray-500 cursor-pointer" />
          <MessageSquare className="w-5 h-5 text-gray-500 cursor-pointer" />
          <Bell className="w-5 h-5 text-gray-500 cursor-pointer" />

          {/* Language */}
          <div className="flex items-center gap-1 cursor-pointer">
            <img
              src="https://i.pinimg.com/736x/6c/16/ff/6c16fff18ac7674cb6b0e383fd21780c.jpg"
              alt="US"
              className="w-5 h-4 object-cover"
            />
          </div>

          {/* Profile */}
          <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-white font-semibold cursor-pointer">
            
          </div>

        </div>
      </div>
    </div>
  );
}
