import React, { useState } from "react";

const App = () => {
  const studentData = [
    { id: 1, name: "Arjun", subject: "Physics", score: 85 },
    { id: 2, name: "Sita", subject: "Maths", score: 92 },
    { id: 3, name: "Meera", subject: "science", score: 67 },
    { id: 4, name: "Ramu", subject: "Hindi", score: 55 }
  ];

  const [students, setStudents] = useState(studentData);
  const [sortOrder, setSortOrder] = useState(true);
  const [filterSubject, setFilterSubject] = useState("");

  // Sorting
  const sortByScore = () => {
    const sorted = [...students].sort((a, b) =>
      sortOrder ? a.score - b.score : b.score - a.score
    );
    setStudents(sorted);
    setSortOrder(!sortOrder);
  };

  // Filtering
  const handleFilter = (subject) => {
    setFilterSubject(subject);
    subject === ""
      ? setStudents(studentData)
      : setStudents(studentData.filter((s) => s.subject === subject));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Student Marks Table</h2>

      {/* Filter Dropdown */}
      <select value={filterSubject} onChange={(e) => handleFilter(e.target.value)}>
        <option value="">All Subjects</option>
        <option value="Maths">Maths</option>
        <option value="Hindi">Hindi</option>
        <option value="Science">Science</option>
      </select>

      {/* Sort Button */}
      <button onClick={sortByScore} style={{ marginLeft: "10px" }}>
        Sort by Score {sortOrder ? "↑" : "↓"}
      </button>

      {/* Table Display */}
      <table border="1" style={{ marginTop: "20px", width: "50%", marginLeft: "auto", marginRight: "auto" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
