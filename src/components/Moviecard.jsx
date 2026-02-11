import React, { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const { favorites, addToFavorites, removeFromFavorites } =
    useContext(MovieContext);

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  const handleFavoriteClick = () => {
    if (isFavorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  return (
    <div>
      <img src={movie.poster_path} alt={movie.title} width="150" />
      <h3>{movie.title}</h3>
      <p>Popularity: {movie.popularity}</p>

      <button onClick={handleFavoriteClick}>
        {isFavorite ? "Remove" : "Add to Favorites"}
      </button>
    </div>
  );
};

export default MovieCard;
