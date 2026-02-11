import React,{ useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const SortOptions = () => {
  const { setSortOption } = useContext(MovieContext);

  return (
    <select onChange={(e) => setSortOption(e.target.value)}>
      <option value="">Sort</option>
      <option value="title-asc">Title A-Z</option>
      <option value="title-desc">Title Z-A</option>
      <option value="pop-asc">Popularity Low-High</option>
      <option value="pop-desc">Popularity High-Low</option>
    </select>
  );
};

export default SortOptions;
