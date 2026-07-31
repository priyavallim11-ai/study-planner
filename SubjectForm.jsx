import { useState } from "react";
import "../styles/Form.css";

function SubjectForm({ subjects, setSubjects }) {
  const [subject, setSubject] = useState("");

  const addSubject = () => {
    if (subject.trim() === "") return;

    setSubjects([
      ...subjects,
      {
        id: Date.now(),
        name: subject,
      },
    ]);

    setSubject("");
  };

  const deleteSubject = (id) => {
    setSubjects(subjects.filter((item) => item.id !== id));
  };

  return (
    <div className="subject-container">
      <h2>📚 Subjects</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter Subject Name"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <button onClick={addSubject}>Add</button>
      </div>

      <div className="subject-list">
        {subjects.map((item) => (
          <div className="subject-item" key={item.id}>
            <span>{item.name}</span>

            <button onClick={() => deleteSubject(item.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SubjectForm;