import { useState } from 'react';
import { useMovies } from '../context/MoviesContext';

export default function Hero(){
    const { movies } = useMovies();
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextMovie = () => {
        setCurrentIndex((prev) => (prev + 1) % movies.length);
    };

    const prevMovie = () => {
        setCurrentIndex((prev) => (prev - 1 + movies.length) % movies.length);
    };

    if (movies.length === 0) return null;

    const currentMovie = movies[currentIndex];

    return(
        <div className="container">
            <h1 className="head">Top Movies</h1>
            <div className="carousel">
                <svg 
                    onClick={prevMovie}
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className="arrows"
                    style={{ cursor: 'pointer' }}
                >
                    <path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd"></path>
                </svg>
                <a href={`/action/${currentMovie.id}`}>
                    <img className="image" src={currentMovie.image} alt={currentMovie.name}/>
                </a>
                <svg 
                    onClick={nextMovie}
                    className="arrows" 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="currentColor"
                    style={{ cursor: 'pointer' }}
                >
                    <path fillRule="evenodd" d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z" clipRule="evenodd"></path>
                </svg>
            </div>
        </div>
    )
}