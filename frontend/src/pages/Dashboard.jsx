
import { Users, GraduationCap, BookOpen } from "lucide-react";
import { Link } from "react-router";

function Dashboard() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500 mt-1">
          Welcome to Student Management System
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <Users size={30} className="text-blue-600" />
          <h2 className="text-gray-500 mt-4">Manage Students</h2>
          <p className="text-xl font-bold mt-2">Student Records</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <GraduationCap size={30} className="text-green-600" />
          <h2 className="text-gray-500 mt-4">Student Management</h2>
          <p className="text-xl font-bold mt-2">Easy & Simple</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <BookOpen size={30} className="text-purple-600" />
          <h2 className="text-gray-500 mt-4">Academic Records</h2>
          <p className="text-xl font-bold mt-2">Organized Data</p>
        </div>

      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-lg font-bold text-gray-800">
          Quick Actions
        </h2>

        <Link
          to="/students"
          className="inline-block mt-4 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
        >
          View Students
        </Link>
      </div>

    </div>
  );
}

export default Dashboard;
