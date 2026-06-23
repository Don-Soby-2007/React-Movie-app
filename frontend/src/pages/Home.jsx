import MovieCard from "../components/MovieCard";
import "../css/Home.css";
import { Search } from "lucide-react";
import { useState } from "react";

function Home() {
  const [query, setQuery] = useState("");
  const movies = [
    { id: 1, title: "Jhon Wick", release_date: 2008 },
    { id: 2, title: "How to train your dragon", release_date: 2019 },
    { id: 3, title: "Avatar", release_date: 2024 },
    { id: 4, title: "Insuption", release_date: 2016 },
  ];
  const handleSearch = (e) => {
    e.preventDefault();
    alert(query);
  };
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="searh-form">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search for movies..."
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          <Search />
        </button>
      </form>
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
