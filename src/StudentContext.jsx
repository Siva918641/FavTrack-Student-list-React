import { createContext, useState } from "react";

const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (student) => {
    const exists = favourites.find((s) => s.id === student.id);
    if (!exists) {
      setFavourites([...favourites, student]);
    }
  };

  const removeFromFavourite = (id) => {
    setFavourites(favourites.filter((s) => s.id !== id));
  };

  return (
    <StudentContext.Provider
      value={{ favourites, addToFavourite, removeFromFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export default StudentContext;
