
const API_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

// Get all students
export const getStudents = async () => {
  const response = await fetch(`${API_URL}/students`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch students");
  }

  return result.data;
};

// Get student by ID
export const getStudentById = async (id) => {
  const response = await fetch(`${API_URL}/students/${id}`);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Student not found");
  }

  return result.data ?? result;
};

// Add student
export const createStudent = async (student) => {
  const response = await fetch(`${API_URL}/students`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create student");
  }

  return result.data;
};

// Update student
export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update student");
  }

  return result.data;
};

// Delete student
export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/students/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete student");
  }

  return result;
};
