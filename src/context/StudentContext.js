import { createContext, useState } from "react";

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [students, setStudents] = useState([
    { id: 1, name: "Yusuf" },
    { id: 2, name: "Shameer" },
    { id: 3, name: "Irshath" },
  ]);

  const [favourites, setFavourites] = useState([]);

  // Add to favourites (no duplicates)
  const addToFavourite = (student) => {
    const exists = favourites.find((s) => s.id === student.id);
    if (!exists) {
      setFavourites([...favourites, student]);
    }
  };

  // Remove from favourites
  const removeFromFavourite = (id) => {
    setFavourites(favourites.filter((s) => s.id !== id));
  };

  // Add new student
  const addStudent = (name) => {
    if (!name.trim()) return;
    setStudents([
      ...students,
      { id: Date.now(), name }
    ]);
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        favourites,
        addToFavourite,
        removeFromFavourite,
        addStudent
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};
