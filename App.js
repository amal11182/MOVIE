import React, { useState } from 'react';
import MovieList from './MovieList';
import Filter from './Filter';
import AddMovie from './AddMovie';

const initialMovies = [
  {
    title: "Inception",
    description: "A thief who steals corporate secrets through dream-sharing technology.",
    posterURL: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 8.8
  },
  {
    title: "The Dark Knight",
    description: "Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into chaos.",
    posterURL: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9.0
  },
  {
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space to ensure humanity's survival.",
    posterURL: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.6
  }
];

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === '' || movie.rating >= Number(ratingFilter);
    return matchesTitle && matchesRating;
  });

  return (
    <div style={{ backgroundColor: '#f7f7f7', minHeight: '100vh', paddingBottom: '50px' }}>
      <h1 style={{ textAlign: 'center', paddingTop: '30px' }}>🎬 My Movie App</h1>

      <AddMovie onAddMovie={handleAddMovie} />

      <Filter
        titleFilter={titleFilter}
        setTitleFilter={setTitleFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
      />

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
