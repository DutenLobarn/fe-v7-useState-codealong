import { useState } from "react";

const movies = [
  { id: 1, title: "The Matrix" },
  { id: 2, title: "Inception" },
  { id: 3, title: "Interstellar" },
];

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  function toogleFavorite(movie) {
    const exist = favorites.find((f) => f.id === movie.id);

    if (exist) {
      setFavorites(favorites.filter((f) => f.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  }

  function isFavorite(id) {
    return favorites.some((f) => f.id === id);
  }

  return (
    <section>
      <h2>Favorites</h2>

      <ul>
        {movies.map((movie) => {
          return (
            <li key={movie.id}>
              {movie.title}
              <button onClick={() => toogleFavorite(movie)}>
                {isFavorite(movie.id) ? "Remove" : "Add"}
              </button>
            </li>
          );
        })}
      </ul>

      <p>Antal favoriter: {favorites.length}</p>

      {favorites.length > 0 && (
        <>
          <p>Mina favorit filmer:</p>
          <ul>
            {favorites.map((favorite) => {
              return <li key={favorite.id}>{favorite.title}</li>;
            })}
          </ul>
        </>
      )}
    </section>
  );
}

export default Favorites;
