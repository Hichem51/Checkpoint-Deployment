import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const emptyForm = {
  name: "",
  email: "",
  course: ""
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const loadStudents = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/students");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load students.");
      }

      setStudents(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save student.");
      }

      setStudents((currentStudents) => [data, ...currentStudents]);
      setForm(emptyForm);
      setMessage("Student saved successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteStudent = async (studentId) => {
    setMessage("");

    try {
      const response = await fetch(`/api/students/${studentId}`, {
        method: "DELETE"
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete student.");
      }

      setStudents((currentStudents) => currentStudents.filter((student) => student._id !== studentId));
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Cloud Fundamentals & Deployment</p>
          <h1>MERN Student Website</h1>
          <p className="intro">
            A simple full-stack student directory using MongoDB, Express, React, and Node.js. It is ready to run locally and deploy to Microsoft Azure App Service.
          </p>
        </div>
        <div className="status-panel">
          <span className="status-dot" />
          <span>Azure-ready MERN app</span>
        </div>
      </section>

      <section className="workspace">
        <form className="student-form" onSubmit={handleSubmit}>
          <h2>Add Student</h2>
          <label>
            Full name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Example: Hichem Benali" required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="student@example.com" required />
          </label>
          <label>
            Course
            <input name="course" value={form.course} onChange={handleChange} placeholder="MERN Deployment" required />
          </label>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save student"}
          </button>
        </form>

        <section className="student-list">
          <div className="list-header">
            <h2>Students</h2>
            <button type="button" className="secondary-button" onClick={loadStudents}>
              Refresh
            </button>
          </div>

          {message && <p className="message">{message}</p>}
          {loading && <p className="empty-state">Loading students...</p>}
          {!loading && students.length === 0 && <p className="empty-state">No students yet. Add the first one from the form.</p>}

          <div className="students">
            {students.map((student) => (
              <article className="student-card" key={student._id}>
                <div>
                  <h3>{student.name}</h3>
                  <p>{student.email}</p>
                  <span>{student.course}</span>
                </div>
                <button type="button" className="delete-button" onClick={() => deleteStudent(student._id)}>
                  Delete
                </button>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
