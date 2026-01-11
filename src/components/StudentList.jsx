import { useContext } from "react";
import StudentContext from "../StudentContext";

function StudentList() {
  const { addToFavourite, favourites } = useContext(StudentContext);

  const students = [
    { id: 1, name: "Sivasankaran", roll: 20 },
    { id: 2, name: "Michael", roll: 21 },
    { id: 3, name: "Vasanth", roll: 22 },
    { id: 4, name: "Naresh", roll: 23 },
    { id: 5, name: "Aravind", roll: 24 },
    { id: 6, name: "Archana", roll: 25 },
    { id: 7, name: "Gokul", roll: 26 },
    { id: 8, name: "Dhivya", roll: 27 },
    { id: 9, name: "Ganesh", roll: 28 },
    { id: 10, name: "Karthikeyan", roll: 29 },
    { id: 11, name: "Ismail", roll: 30 },
    { id: 12, name: "Roshan", roll: 31 },
    { id: 13, name: "Roshini", roll: 32 },
    { id: 14, name: "Fathima", roll: 33 },
    { id: 15, name: "Feroz", roll: 34 },
    { id: 16, name: "Fasil Ahmad", roll: 35 },
    { id: 17, name: "Nagarajan", roll: 36 },
    { id: 18, name: "Prasanna", roll: 37 },
    { id: 19, name: "Srininvasan", roll: 38 },
    { id: 20, name: "Mohan", roll: 39 },
    { id: 21, name: "Jeffrey Boopathy", roll: 40 },
    { id: 22, name: "Mano", roll: 41 },
    { id: 23, name: "Mahesh", roll: 42 },
    { id: 24, name: "Vignesh", roll: 43 },
    { id: 25, name: "Selva", roll: 44 },
    { id: 26, name: "Johnnathan", roll: 45 },
    { id: 27, name: "Joseph", roll: 46 },
    { id: 28, name: "Keerthana", roll: 47 },
    { id: 29, name: "Raguvaran", roll: 48 },
    { id: 30, name: "Harish", roll: 49 },


  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        All Students
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student) => {
          const isFav = favourites.some((s) => s.id === student.id);

          return (
            <div
              key={student.id}
              className="bg-white rounded-xl p-5 shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-700">
                {student.name}
              </h3>
              <p className="text-gray-500 mb-4">
                Roll No: {student.roll}
              </p>

              <button
                onClick={() => addToFavourite(student)}
                disabled={isFav}
                className={`w-full py-2 rounded font-semibold ${
                  isFav
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-indigo-500 text-white hover:bg-indigo-600"
                }`}
              >
                {isFav ? "Added ⭐" : "Add to Favourite"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StudentList;
