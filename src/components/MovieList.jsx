import React, { useContext, useMemo } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieCard from "./Moviecard";

const MovieList = () => {
  const { movies, searchQuery, sortOption } = useContext(MovieContext);

  const filteredMovies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let result = movies.filter((movie) => {
      // ✅ FIXED: Use correct API fields
      const title = movie.original_title?.toLowerCase() || "";
      const overview = movie.overview?.toLowerCase() || "";

      return title.includes(query) || overview.includes(query);
    });

    // clone before sorting
    result = [...result];

    // ✅ FIXED sorting to use original_title
    if (sortOption === "title-asc") {
      result.sort((a, b) =>
        (a.original_title || "").localeCompare(b.original_title || "")
      );
    }

    if (sortOption === "title-desc") {
      result.sort((a, b) =>
        (b.original_title || "").localeCompare(a.original_title || "")
      );
    }

    if (sortOption === "pop-asc") {
      result.sort((a, b) =>
        (a.popularity || 0) - (b.popularity || 0)
      );
    }

    if (sortOption === "pop-desc") {
      result.sort((a, b) =>
        (b.popularity || 0) - (a.popularity || 0)
      );
    }

    return result;
  }, [movies, searchQuery, sortOption]);

  return (
    <div>
      {filteredMovies.length === 0 ? (
        <h2>No movies found !!</h2>
      ) : (
        filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))
      )}
    </div>
  );
};

export default MovieList;
