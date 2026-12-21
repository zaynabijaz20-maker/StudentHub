import { useState } from "react";

function AddStudent({ onAddStudent })  {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [semester, setSemester] = useState("");
  const [status, setStatus] = useState("Active");

  function handleSubmit(e) {
    e.preventDefault();

    const student = {
      name,
      email,
      course,
      semester,
      status
    };

   onAddStudent(student);
    alert("Student added successfully!");

    setName("");
    setEmail("");
    setCourse("");
    setSemester("");
    setStatus("Active");
  }

  return (
    <div>
      <h1>Add New Student</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          required
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default AddStudent;