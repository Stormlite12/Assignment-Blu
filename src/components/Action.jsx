import { useMovies } from '../context/MoviesContext';

export default function Action(){
  const { movies } = useMovies();
  const actionMovies = movies.filter(movie => movie.category === "action");

  return(
    <div>
      <div className="title">Action</div>
      <div className="movies-section">
        <div className="movies">
          {actionMovies.map((movie) => (
            <a key={movie.id} href={`/action/${movie.id}`}>
              <img className="images" src={movie.image} alt="movie poster" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}