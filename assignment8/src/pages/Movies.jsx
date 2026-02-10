import { movies } from "../data/movies";
import { useNavigate } from "react-router-dom";

function Movies() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="container">
        <h1>Now Showing</h1>

        <div className="grid">
          {movies.map((m) => (
            <div
              className="card"
              key={m.id}
              onClick={() => navigate(`/movie/${m.id}`)}
            >
              <img src={m.image} />
              <h3>{m.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Movies;
