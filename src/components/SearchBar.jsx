import React,{ useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useContext(MovieContext);

  return (
    <input
      type="text"
      placeholder="Search by title or character"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
};

export default SearchBar;
