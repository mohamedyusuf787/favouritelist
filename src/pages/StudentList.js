import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";

function StudentList() {
  const { students, addToFavourite, addStudent } =
    useContext(StudentContext);

  const [name, setName] = useState("");

  const handleAdd = () => {
    addStudent(name);
    setName("");
  };

  return (
    <div className="container">
      <h2>Student List</h2>

      {/* Add New Student */}
      <div className="add-box">
        <input className="input-box"
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleAdd}>Add Student</button>
      </div>

      {students.map((student) => (
        <div key={student.id} className="card">
          <span>{student.name}</span>
          <button className="btn-fav" onClick={() => addToFavourite(student)}>
            Add to Favourite
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;
