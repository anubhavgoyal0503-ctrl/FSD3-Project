
import { useNavigate } from "react-router";
import StudentForm from "../components/StudentForm";
import { createStudent } from "../services/student.service";

function AddStudent() {
  const navigate = useNavigate();

  const handleSubmit = async (student) => {
    try {
      await createStudent(student);
      alert("Student added successfully!");
      navigate("/students");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Add New Student
        </h1>
        <p className="text-gray-500 mt-1">
          Enter student details below
        </p>
      </div>

      <StudentForm
        onSubmit={handleSubmit}
        buttonText="Add Student"
      />
    </div>
  );
}

export default AddStudent;
