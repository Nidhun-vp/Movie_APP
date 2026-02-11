import React, { useContext, useState } from "react";
import { ThemeContext } from "../context/Themecontext";
import SearchBar from "../components/SearchBar";
import SortOptions from "../components/SortOptions";
import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination";
import Favorites from "../components/Favorites";

const Dashboard = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState("movies");

  return (
    <div className={theme === "light" ? "light" : "dark"}>

      {/* Tabs */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setActiveTab("movies")}
          className={`px-4 py-2 rounded ${
            activeTab === "movies" ? "bg-blue-500 text-white" : "bg-gray-300"
          }`}
        >
          Movies
        </button>

        <button
          onClick={() => setActiveTab("favorites")}
          className={`px-4 py-2 rounded ${
            activeTab === "favorites" ? "bg-red-500 text-white" : "bg-gray-300"
          }`}
        >
          Favorites
        </button>
      </div>

      {/* Search & Sort Always Visible */}
      <SearchBar />
      <SortOptions />

      {/* Theme Button */}
      <button
        onClick={toggleTheme}
        className="px-5 py-2 rounded-lg font-medium 
                   bg-gray-800 text-white 
                   hover:bg-gray-700 
                   dark:bg-blue-400 dark:text-black dark:hover:bg-yellow-300 
                   transition duration-300 shadow-md hover:shadow-lg mb-4"
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      {/* Conditional Content */}
      {activeTab === "movies" && (
        <>
          <MovieList />
          <Pagination />
        </>
      )}

      {activeTab === "favorites" && <Favorites />}

    </div>
  );
};

export default Dashboard;
