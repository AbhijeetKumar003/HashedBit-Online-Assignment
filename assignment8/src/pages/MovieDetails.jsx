import { useParams, useNavigate } from "react-router-dom";
import { movies } from "../data/movies";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === Number(id));

  return (
    <div className="page">
      <div className="container">
        <h1>{movie.title}</h1>
        <img src={movie.image} className="detail-img" />
        <p>{movie.description}</p>
        <p><b>Duration:</b> {movie.duration}</p>
        <p><b>Rating:</b> {movie.rating}</p>
        <button onClick={() => navigate(`/book/${movie.id}`)}>
          Book Seat
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
