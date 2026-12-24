
import { GraduationCap, Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="h-16 bg-white border-b flex items-center justify-between px-6">
      
      <div className="flex items-center gap-2">
        <GraduationCap size={28} className="text-blue-600" />
        <h1 className="text-xl font-bold text-gray-800">
          Student Management
        </h1>
      </div>

      <div className="flex items-center gap-5">
        <Bell size={22} className="text-gray-600 cursor-pointer" />

        <div className="flex items-center gap-2">
          <UserCircle size={28} className="text-blue-600" />
          <span className="font-medium text-gray-700">
            Admin
          </span>
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
