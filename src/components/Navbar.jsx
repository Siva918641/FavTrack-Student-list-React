import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <header className="bg-indigo-600 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        
        {/* App Title */}
        <h1 className="text-2xl font-bold text-white">
          ⭐ FavTrack – Student List
        </h1>

        {/* Navigation */}
        <nav className="flex gap-6">
          <Link
            to="/"
            className={`font-semibold ${
              location.pathname === "/"
                ? "text-yellow-300 underline underline-offset-4"
                : "text-white hover:text-yellow-200"
            }`}
          >
            Students
          </Link>

          <Link
            to="/favourites"
            className={`font-semibold ${
              location.pathname === "/favourites"
                ? "text-yellow-300 underline underline-offset-4"
                : "text-white hover:text-yellow-200"
            }`}
          >
            Favourites
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
