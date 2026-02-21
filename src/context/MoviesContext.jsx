import { createContext, useState, useContext, useEffect } from 'react';

const MoviesContext = createContext();

const initialMovies = [
  // Action movies
  {
    id: 101,
    name: "Creed III",
    rating: 4,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/cvsXj3I9Q2iyyIo95AecSd1tad7.jpg",
    description: "After dominating the boxing world, Adonis Creed has been thriving in both his career and family life. When a childhood friend and former boxing prodigy, Damian Anderson, resurfaces after serving a long sentence in prison, he is eager to prove that he deserves his shot in the ring. The face-off between former friends is more than just a fight. To settle the score, Adonis must put his future on the line to battle Damian — a fighter who has nothing to lose.",
    link: ""
  },
  {
    id: 102,
    name: "John Wick 4",
    rating: 5,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    description: "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    link: ""
  },
  {
    id: 103,
    name: "Fast X",
    rating: 4,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/3BSxAjiporlwQTWzaHZ9Yrl5C9D.jpg",
    description: "Over many missions and against impossible odds, Dom Toretto and his family have outsmarted, out-nerved and outdriven every foe in their path. Now, they confront the most lethal opponent they've ever faced: A terrifying threat emerging from the shadows of the past who's fueled by blood revenge, and who is determined to shatter this family and destroy everything—and everyone—that Dom loves, forever.",
    link: ""
  },
  {
    id: 104,
    name: "Mission Impossible",
    rating: 5,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/vNVFt6dtcqnI7hqa6LFBUibuFiw.jpg",
    description: "Ethan Hunt and his IMF team embark on their most dangerous mission yet: To track down a terrifying new weapon that threatens all of humanity before it falls into the wrong hands. With control of the future and the world's fate at stake and dark forces from Ethan's past closing in, a deadly race around the globe begins.",
    link: ""
  },
  {
    id: 105,
    name: "Extraction 2",
    rating: 4,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/dHx5yuBb05U9vNaNhIBD7jWyxPk.jpg",
    description: "Back from the brink of death, highly skilled commando Tyler Rake takes on another dangerous mission: saving the imprisoned family of a ruthless gangster.",
    link: ""
  },
  {
    id: 106,
    name: "The Equalizer 3",
    rating: 4,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/p6yUjhvNGQpFZilKwOKbxQ1eHlo.jpg",
    description: "Robert McCall finds himself at home in Southern Italy but he discovers his friends are under the control of local crime bosses. As events turn deadly, McCall knows what he has to do: become his friends' protector by taking on the mafia.",
    link: ""
  },
  {
    id: 107,
    name: "Expendables 4",
    rating: 3,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/m23ltq04OwldiYGmHX8gA4kCtoP.jpg",
    description: "Armed with every weapon they can get their hands on and the skills to use them, The Expendables are the world's last line of defense and the team that gets called when all other options are off the table. But new team members with new styles and tactics are going to give 'new blood' a whole new meaning.",
    link: ""
  },
  {
    id: 108,
    name: "The Creator",
    rating: 4,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/8eJf0hxgIhE6QSxbtuNCekTddy1.jpg",
    description: "Amid a future war between the human race and the forces of artificial intelligence, a hardened ex-special forces agent grieving the disappearance of his wife, is recruited to hunt down and kill the Creator, the elusive architect of advanced AI who has developed a mysterious weapon with the power to end the war—and mankind itself.",
    link: ""
  },
  {
    id: 109,
    name: "Gran Turismo",
    rating: 4,
    category: "action",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/ujr5pztc1oitbe7ViMUOilFaJ7s.jpg",
    description: "The ultimate wish-fulfillment tale of a teenage Gran Turismo player whose gaming skills won him a series of Nissan competitions to become an actual professional racecar driver.",
    link: ""
  },
  {
    id: 110,
    name: "Avengers Endgame",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg",
    description: "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos. With the help of remaining allies, the Avengers must assemble once more in order to undo Thanos' actions and restore order to the universe once and for all, no matter what consequences may be in store.",
    link: ""
  },
  {
    id: 111,
    name: "Avengers",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    description: "When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster. Spanning the globe, a daring recruitment effort begins!",
    link: ""
  },
  {
    id: 112,
    name: "Black Panther",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/5UsK3grJvtQrtzEgqNlDljJW96w.jpg",
    description: "King T'Challa returns home to the reclusive, technologically advanced African nation of Wakanda to serve as his country's new leader. However, T'Challa soon finds that he is challenged for the throne by factions within his own country as well as without. Using powers reserved to Wakandan kings, T'Challa assumes the Black Panther mantle to join with ex-girlfriend Nakia, the queen-mother, his princess-kid sister, members of the Dora Milaje and an American secret agent, to prevent Wakanda from being dragged into a world war.",
    link: ""
  },
  {
    id: 113,
    name: "Spider-Man",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/to0spRl1CMDvyUbOnbb4fTk3VAd.jpg",
    description: "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a super-hero. When he asks for help from Doctor Strange the stakes become even more dangerous, forcing him to discover what it truly means to be Spider-Man.",
    link: ""
  },
  {
    id: 114,
    name: "Doctor Strange",
    rating: 4,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/rg8N7x27Ef6PvlIiioLStf9ZaIO.jpg",
    description: "Doctor Strange, with the help of mystical allies both old and new, traverses the mind-bending and dangerous alternate realities of the Multiverse to confront a mysterious new adversary.",
    link: ""
  },
  {
    id: 115,
    name: "Justice League",
    rating: 4,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/pFlaoHTZeyNkG83vxsAJiGzfSsa.jpg",
    description: "Determined to ensure Superman's ultimate sacrifice was not in vain, Bruce Wayne aligns forces with Diana Prince with plans to recruit a team of metahumans to protect the world from an approaching threat of catastrophic proportions.",
    link: ""
  },
  {
    id: 116,
    name: "Guardians Galaxy",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/KoYWXbnYuS3b0GyQPkbuexlVK9.jpg",
    description: "Peter Quill, still reeling from the loss of Gamora, must rally his team around him to defend the universe along with protecting one of their own. A mission that, if not completed successfully, could quite possibly lead to the end of the Guardians as we know them.",
    link: ""
  },
  {
    id: 117,
    name: "Captain America",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg",
    description: "After the cataclysmic events in New York with The Avengers, Steve Rogers, aka Captain America is living quietly in Washington, D.C. and trying to adjust to the modern world. But when a S.H.I.E.L.D. colleague comes under attack, Steve becomes embroiled in a web of intrigue that threatens to put the world at risk.",
    link: ""
  },
  {
    id: 118,
    name: "Iron Man",
    rating: 5,
    category: "superhero",
    image: "https://www.themoviedb.org/t/p/w600_and_h900_bestv2/cj2gWN7TdH1iUG6pUQyqv9N2AXc.jpg",
    description: "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil.",
    link: ""
  },
];

// Load movies from localStorage or use initial data
const loadMovies = () => {
  const stored = localStorage.getItem('movies');
  return stored ? JSON.parse(stored) : initialMovies;
};

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState(loadMovies);

  // Save to localStorage whenever movies change
  useEffect(() => {
    localStorage.setItem('movies', JSON.stringify(movies));
  }, [movies]);

  const addMovie = (movie) => {
    setMovies(prev => [...prev, movie]);
  };

  const updateMovie = (id, updatedMovie) => {
    setMovies(prev => 
      prev.map(m => m.id === parseInt(id) ? { ...m, ...updatedMovie } : m)
    );
  };

  const deleteMovie = (id) => {
    setMovies(prev => prev.filter(m => m.id !== parseInt(id)));
  };

  return (
    <MoviesContext.Provider value={{ movies, addMovie, updateMovie, deleteMovie }}>
      {children}
    </MoviesContext.Provider>
  );
}

export const useMovies = () => {
  const context = useContext(MoviesContext);
  if (!context) {
    throw new Error('useMovies must be used within MoviesProvider');
  }
  return context;
};