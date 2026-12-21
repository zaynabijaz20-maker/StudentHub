
import AddStudent from "./AddStudent";
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [currentPage, setCurrentPage] = useState("Dashboard");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function addStudent(student) {
    setStudents((previousStudents) => [...previousStudents, student]);
    setCurrentPage("All Students");
  }

  function deleteStudent(index) {
    const updatedStudents = students.filter(
      (_, i) => i !== index
    );
    setStudents(updatedStudents);
  }

  function editStudent(index) {
    const student = students[index];
    const newName = prompt("Enter new student name:", student.name);

    if (newName === null || newName.trim() === "") {
      return;
    }

    const updatedStudents = [...students];

    updatedStudents[index] = {
      ...student,
      name: newName.trim()
    };

    setStudents(updatedStudents);
  }

  function renderPage() {
    if (currentPage === "About") {
      return (
        <div>
          <h1>About StudentHub</h1>
          <p>Student Management System</p>

          <div className="card">
            <h3>Our Purpose</h3>
            <p>
              StudentHub is a Student Management System
              designed to manage student records easily.
            </p>
            <p>
              It helps users add, edit, delete, search
              and manage student information.
            </p>
          </div>
        </div>
      );
    }

    if (currentPage === "Contact") {
      return (
        <div>
          <h1>Contact Us</h1>
          <p>StudentHub Contact Information</p>

          <div className="card">
            <h3>Get in Touch</h3>
            <p>Email: studenthub@example.com</p>
            <p>Project: Student Management System</p>
            <p>Thank you for visiting StudentHub!</p>
          </div>
        </div>
      );
    }

    if (currentPage === "Add Student") {
      return (
        <div>
          <h1>Add New Student</h1>
          <AddStudent onAddStudent={addStudent} />
        </div>
      );
    }

    if (currentPage === "All Students") {
      const filteredStudents = students
        .map((student, index) => ({
          ...student,
          originalIndex: index
        }))
        .filter((student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
          (selectedCourse === "" ||
            student.course.trim().toUpperCase() === selectedCourse) &&
          (selectedStatus === "" ||
            student.status === selectedStatus)
        );

      return (
        <div>
          <h1>All Students</h1>
          <p>Manage your student records easily.</p>

          <div className="student-filters">
            <input
              type="text"
              placeholder="Search student by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              <option value="">All Courses</option>
              <option value="BSCS">BSCS</option>
              <option value="BSIT">BSIT</option>
              <option value="BSSE">BSSE</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <h3 className="student-count">
            Total Records: {filteredStudents.length}
          </h3>

          {filteredStudents.length === 0 ? (
            <div className="card">
              <h3>No Students Found</h3>
              <p>Try changing your search or filters.</p>
            </div>
          ) : (
            <div className="student-list">
              {filteredStudents.map((student) => (
                <div className="card student-card" key={student.originalIndex}>
                  <h3>{student.name}</h3>
                  <p>Email: {student.email}</p>
                  <p>Course: {student.course}</p>
                  <p>Semester: {student.semester}</p>
                  <p>Status: {student.status}</p>

                  <button
                    onClick={() => editStudent(student.originalIndex)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteStudent(student.originalIndex)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <div>
        <h1>Welcome to StudentHub</h1>
        <p>Student Management System</p>

        <div className="dashboard">
          <div className="card">
            <h3>Total Students</h3>
            <h2>{students.length}</h2>
          </div>

          <div className="card">
            <h3>Active Students</h3>
            <h2>
              {students.filter(
                (student) => student.status === "Active"
              ).length}
            </h2>
          </div>

          <div className="card">
            <h3>Inactive Students</h3>
            <h2>
              {students.filter(
                (student) => student.status === "Inactive"
              ).length}
            </h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>StudentHub</h2>

        <nav>
          <p onClick={() => setCurrentPage("Dashboard")}>
            Dashboard
          </p>

          <p onClick={() => setCurrentPage("Add Student")}>
            Add Student
          </p>

          <p onClick={() => setCurrentPage("All Students")}>
            All Students
          </p>

          <p onClick={() => setCurrentPage("About")}>
            About
          </p>

          <p onClick={() => setCurrentPage("Contact")}>
            Contact
          </p>
        </nav>
      </aside>

      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
