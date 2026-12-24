
function StudentForm({ onSubmit, initialData = {}, buttonText = "Add Student" }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const student = {
      name: formData.get("name"),
      email: formData.get("email"),
      rollNumber: formData.get("rollNumber"),
      branch: formData.get("branch"),
    };

    onSubmit(student);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-sm space-y-4"
    >
      <div>
        <label className="block mb-2 font-medium">Student Name</label>
        <input
          name="name"
          defaultValue={initialData.name || ""}
          required
          className="w-full border rounded-lg p-3"
          placeholder="Enter student name"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Email</label>
        <input
          name="email"
          type="email"
          defaultValue={initialData.email || ""}
          required
          className="w-full border rounded-lg p-3"
          placeholder="Enter email"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Roll Number</label>
        <input
          name="rollNumber"
          defaultValue={initialData.rollNumber || ""}
          required
          className="w-full border rounded-lg p-3"
          placeholder="Enter roll number"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">Branch</label>
        <select
          name="branch"
          defaultValue={initialData.branch || "CSE"}
          className="w-full border rounded-lg p-3"
        >
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
          <option value="CE">CE</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        {buttonText}
      </button>
    </form>
  );
}

export default StudentForm;
