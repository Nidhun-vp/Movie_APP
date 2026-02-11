import React,{ useContext } from "react";
import { MovieContext } from "../context/MovieContext";

const Favorites = () => {
  const { favorites, removeFromFavorites } = useContext(MovieContext);

  if (favorites.length === 0) {
    return <p>No favorite movies yet.</p>;
  }

  return (
    <div>
      <h2>My Favorites</h2>

      {favorites.map((movie) => (
        <div key={movie.id} style={{ marginBottom: "10px" }}>
          <img
            src={movie.poster_path}
            alt={movie.title}
            width="100"
          />
          <h4>{movie.title}</h4>
          <p>Popularity: {movie.popularity}</p>

          <button onClick={() => removeFromFavorites(movie.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Favorites;
