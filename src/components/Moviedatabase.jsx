import { useState } from 'react';
import { useMovies } from '../context/MoviesContext';
import AddMovies from './AddMovies';

export default function Moviedatabase(){
    const { movies, deleteMovie } = useMovies();
    const [movieToEdit, setMovieToEdit] = useState(null);

    const handleDelete = (id) => {
        deleteMovie(id);
    }

    const handleEdit = (movie) => {
        setMovieToEdit(movie);
    }

    const handleEditComplete = () => {
        setMovieToEdit(null);
    }

    return(
        <div>
            {movieToEdit && (
                <AddMovies movieToEdit={movieToEdit} onEditComplete={handleEditComplete} />
            )}
            <h1 className='database-title'>Movie Database</h1>
            <div className="grid">
                <div className="heading">
                    <div>ID</div>
                    <div>Name</div>
                    <div>Rating</div>
                    <div>Category</div>
                    <div></div>
                    <div></div>
                </div>
                {movies.map((movie) => (
                    <div className="table" key={movie.id}>
                        <input value={movie.id} readOnly />
                        <input value={movie.name} readOnly />
                        <input value={movie.rating} readOnly />
                        <input value={movie.category} readOnly />
                        <button onClick={() => handleEdit(movie)}>Edit</button>
                        <button onClick={() => handleDelete(movie.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    )
}