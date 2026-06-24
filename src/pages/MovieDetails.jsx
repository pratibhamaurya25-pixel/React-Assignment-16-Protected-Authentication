import { useParams } from "react-router-dom";
import { data } from "../data";

function MovieDetails() {
  const { id } = useParams();

  const movie = data.find((item) => item.imdbId === id);

  if (!movie) {
    return <h2>Movie Not Found</h2>;
  }

  return (
    <div className="details-card">
      <h1>{movie.title}</h1>
      <img src={movie.imgUrl} width="200" />

      <p>{movie.description}</p>

      <a href={movie.imdbUrl} target="_blank">
        IMDB
      </a>
    </div>
  );
}

export default MovieDetails;