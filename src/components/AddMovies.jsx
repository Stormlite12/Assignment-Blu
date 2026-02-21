import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMovies } from "../context/MoviesContext";

export default function AddMovies({ movieToEdit, onEditComplete }) {
  const navigate = useNavigate();
  const { addMovie, updateMovie } = useMovies();
  const [formData, setFormData] = useState({
    id: "",
    image: "",
    name: "",
    description: "",
    rating: "",
    category: "action",
    link: ""
  });

  useEffect(() => {
    if (movieToEdit) {
      setFormData({
        id: movieToEdit.id.toString(),
        image: movieToEdit.image,
        name: movieToEdit.name,
        description: movieToEdit.description || "",
        rating: movieToEdit.rating.toString(),
        category: movieToEdit.category,
        link: movieToEdit.link || ""
      });
    }
  }, [movieToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const movieData = {
      id: parseInt(formData.id),
      name: formData.name,
      rating: parseInt(formData.rating),
      category: formData.category,
      image: formData.image,
      description: formData.description,
      link: formData.link
    };
    
    if (movieToEdit) {
      updateMovie(movieData.id, movieData);
      alert("Movie updated successfully!");
      if (onEditComplete) onEditComplete();
    } else {
      addMovie(movieData);
      alert("Movie added successfully!");
      navigate("/");
    }
    
    setFormData({
      id: "",
      image: "",
      name: "",
      description: "",
      rating: "",
      category: "action",
      link: ""
    });
  };

  return (
    <div>
      <form className="movieForm" onSubmit={handleSubmit}>
        <div className="subform">
          <input
            type="number"
            name="id"
            placeholder="Enter Movie ID"
            value={formData.id}
            onChange={handleChange}
            disabled={movieToEdit ? true : false}
            required
          />

          <input
            type="text"
            name="image"
            placeholder="Enter Movie Image URL"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="name"
            placeholder="Enter Movie Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            rows="4"
            placeholder="Enter Movie Description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="subform">
          <input
            type="number"
            name="rating"
            placeholder="Enter Movie Rating"
            value={formData.rating}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="action">Action</option>
            <option value="superhero">Superhero</option>
          </select>

          <input
            type="text"
            name="link"
            placeholder="Enter Movie Link"
            value={formData.link}
            onChange={handleChange}
          />
        </div>
      
        <button type="submit">{movieToEdit ? "Update Movie" : "Add Movie"}</button>
      </form>

      <a className="moviedatabase" href="/movie-database">Movie Database</a>
    </div>
  );
}
