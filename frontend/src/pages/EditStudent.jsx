
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import StudentForm from "../components/StudentForm";
import {
  getStudentById,
  updateStudent,
} from "../services/student.service";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleSubmit = async (updatedStudent) => {
    try {
      await updateStudent(id, updatedStudent);
      alert("Student updated successfully!");
      navigate("/students");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p>Loading student...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!student) return <p>Student not found.</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Edit Student
        </h1>
        <p className="text-gray-500 mt-1">
          Update student details below
        </p>
      </div>

      <StudentForm
        onSubmit={handleSubmit}
        initialData={student}
        buttonText="Update Student"
      />
    </div>
  );
}

export default EditStudent;
