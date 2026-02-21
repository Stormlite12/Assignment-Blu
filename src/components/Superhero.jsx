import { useMovies } from '../context/MoviesContext';

export default function Superhero(){
  const { movies } = useMovies();
  const superheroMovies = movies.filter(movie => movie.category === "superhero");

  return(
    <div>
      <div className="title">Superhero</div>
      <div className="movies-section">
        <div className="movies">
          {superheroMovies.map((movie) => (
            <a key={movie.id} href={`/action/${movie.id}`}>
              <img className="images" src={movie.image} alt="movie poster" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}