import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import Favstudent from "./components/Favstudent";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<Favstudent />} />
        </Routes>
      </div>
    </div>
  );
}


export default App;
