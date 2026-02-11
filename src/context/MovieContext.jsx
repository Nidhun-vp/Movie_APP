import React, { createContext, useState, useEffect } from "react";
import { fetchMovies } from "../Utils/api";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Lazy initialize favorites from localStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Fetch movies when page changes (API pagination only)
  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const data = await fetchMovies(currentPage);

        setMovies(data.data || []);
        setTotalPages(data.total_pages || 1);
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [currentPage]);

  // ✅ Add to favorites (prevent duplicates)
  const addToFavorites = (movie) => {
    const exists = favorites.some((fav) => fav.id === movie.id);
    if (!exists) {
      setFavorites((prev) => [...prev, movie]);
    }
  };

  // ✅ Remove from favorites
  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== id));
  };

  // ✅ Sync favorites with localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <MovieContext.Provider
      value={{
        movies,
        currentPage,
        setCurrentPage,
        totalPages,
        searchQuery,
        setSearchQuery,
        sortOption,
        setSortOption,
        favorites,
        addToFavorites,
        removeFromFavorites,
        loading,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};
