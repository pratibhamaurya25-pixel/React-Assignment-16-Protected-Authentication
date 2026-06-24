import { data } from "../data";
import { Link, useNavigate } from "react-router-dom";

function Movies() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("auth");
    navigate("/");
  }

  return (
    <div className="container">
      <h1>Movies List</h1>

      <button onClick={handleLogout}>Logout</button>

    <div className="movies-grid">
      {data.map((movie) => (
        <div className="movie-card" key={movie.imdbId}>
          <h2>{movie.title}</h2>
          <img src={movie.imgUrl} width="150" />
          <br />

          <Link to={`/movies/${movie.imdbId}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Movies;