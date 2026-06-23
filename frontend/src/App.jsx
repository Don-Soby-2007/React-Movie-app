import "./App.css";
import MovieCard from "./components/MovieCard";

function App() {
  const movie_num = 1;

  return (
    <>
      {movie_num === 1 ? (
        <MovieCard movie={{ title: "Don's Filim", release_date: 2024 }} />
      ) : (
        <MovieCard movie={{ title: "Adhil's Filim", release_date: 2024 }} />
      )}
    </>
  );
}

export default App;
