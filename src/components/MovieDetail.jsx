import { useParams, useNavigate } from 'react-router-dom';
import { useMovies } from '../context/MoviesContext';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies } = useMovies();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-not-found">
        <h1>Movie not found</h1>
        <button onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  return (
    <div className="movie-section">
      <img 
        src={movie.image} 
        alt={movie.name}
        height={250}
        width={200}
        className="movie-detail-image"
      />
      
      <div className="movie-details">
        <p className="desc">{movie.name}</p>
        
        <a 
          className="button" 
          href={movie.link || "#"}
          target={movie.link ? "_blank" : "_self"}
          rel="noopener noreferrer"
        >
          Play Now
        </a>
        
        <p className="desc">
          Rating : {movie.rating} / 5
        </p>
        
        <p className="desc">
          {movie.description || "No description available."}
        </p>
      </div>
    </div>
  );
}