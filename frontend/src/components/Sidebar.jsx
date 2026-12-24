
import { LayoutDashboard, Users } from "lucide-react";
import { NavLink } from "react-router";

function Sidebar() {
  const linkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-600 hover:bg-blue-50"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-white border-r p-4">
      <h2 className="text-xs font-semibold text-gray-400 mb-4 px-4">
        MAIN MENU
      </h2>

      <nav className="space-y-2">
        <NavLink to="/" className={linkStyle}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/students" className={linkStyle}>
          <Users size={20} />
          Students
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
