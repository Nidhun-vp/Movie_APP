export const fetchMovies = async (page) => {
  const response = await fetch(
    `https://jsonfakery.com/movies/paginated?page=${page}`
  );
  return response.json();
};
