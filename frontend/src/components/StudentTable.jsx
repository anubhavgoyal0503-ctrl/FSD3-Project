
import { Pencil, Trash2 } from "lucide-react";

function StudentTable({ students, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="p-4">Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Roll Number</th>
            <th className="p-4">Branch</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="p-6 text-center text-gray-500">
                No students found
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student._id} className="border-t">
                <td className="p-4">{student.name}</td>
                <td className="p-4">{student.email}</td>
                <td className="p-4">{student.rollNumber}</td>
                <td className="p-4">{student.branch}</td>

                <td className="p-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => onEdit(student)}
                      className="text-blue-600"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => onDelete(student._id)}
                      className="text-red-600"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
