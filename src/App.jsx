import { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([
    { name: "Aaradhya", age: 20, gender: "Female", course: "BCA", id: "STU101" },
    { name: "Madhuri", age: 21, gender: "Female", course: "BSc CS", id: "STU102" },
    { name: "Sanjana", age: 19, gender: "Female", course: "BCom CA", id: "STU103" }
  ]);

  const [form, setForm] = useState({ name: "", age: "", gender: "", course: "", id: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addStudent(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.id.trim()) {
      alert("Please provide Name and ID.");
      return;
    }
    setStudents([...students, { ...form, age: Number(form.age || 0) }]);
    setForm({ name: "", age: "", gender: "", course: "", id: "" });
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Student Profiles</h1>
        <p className="subtitle">Display JSON data, avatars from initials, grid layout & form</p>
      </header>

      <main>
        <section className="grid">
          {students.map((s, idx) => (
            <article className="card" key={idx}>
              <div className="avatar" aria-hidden="true">
                {s.name ? s.name.charAt(0).toUpperCase() : "?"}
              </div>

              <div className="info">
                <h2 className="name">{s.name}</h2>
                <p><strong>ID:</strong> {s.id}</p>
                <p><strong>Age:</strong> {s.age}</p>
                <p><strong>Gender:</strong> {s.gender}</p>
                <p><strong>Course:</strong> {s.course}</p>
              </div>

              <div className="card-actions">
                <button className="btn">View</button>
                <button
                  className="btn ghost"
                  onClick={() => setStudents(students.filter((_, i) => i !== idx))}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </section>

        <section className="form-panel">
          <h2>Add New Student</h2>
          <form onSubmit={addStudent} className="form">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
            <input name="id" value={form.id} onChange={handleChange} placeholder="ID (eg STU104)" />
            <input name="age" value={form.age} onChange={handleChange} placeholder="Age" type="number" />
            <input name="gender" value={form.gender} onChange={handleChange} placeholder="Gender" />
            <input name="course" value={form.course} onChange={handleChange} placeholder="Course" />
            <div style={{ display: "flex", gap: 12 }}>
              <button type="submit" className="btn primary">Add Student</button>
              <button
                type="button"
                className="btn"
                onClick={() => setForm({ name: "", age: "", gender: "", course: "", id: "" })}
              >
                Clear
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
