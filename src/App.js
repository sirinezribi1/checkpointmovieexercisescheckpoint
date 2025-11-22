import "./App.css";
import Filter from "./components/Filter";
import MoviesList from "./MoviesList";
import AddMovie from "./components/AddMovie";
import { useState } from "react";
import movies from "./movies";

function App() {
  const [data, setData] = useState(movies);
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(0);

  const filtredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(title.toLowerCase()) &&
      parseFloat(movie.rating) >= parseFloat(rating)
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Filter setTitle={setTitle} setRating={setRating} />
        <AddMovie setData={setData} data={data} />
      </div>
      <div>
        <MoviesList data={filtredMovies} />
      </div>
    </div>
  );
}

export default App;
