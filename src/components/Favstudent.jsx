import { useContext } from "react";
import StudentContext from "../StudentContext";

function Favstudent() {
  const { favourites, removeFromFavourite } = useContext(StudentContext);

  return (
    <div className="p-6 bg-yellow-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-yellow-800">
        ⭐ Favourite Students
      </h2>

      {favourites.length === 0 ? (
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <p className="text-gray-600 text-lg">
            No favourite students added yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {favourites.map((student) => (
            <div
              key={student.id}
              className="bg-white border-l-4 border-yellow-400 rounded-lg p-5 shadow flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-700">
                  {student.name}
                </h3>
                <p className="text-gray-500">
                  Roll No: {student.roll}
                </p>
              </div>

              <button
                onClick={() => removeFromFavourite(student.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Remove ❌
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favstudent;
