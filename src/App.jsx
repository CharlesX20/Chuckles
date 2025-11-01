import './App.css'
import React from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx'
import IntroAnimation from './components/IntroAnimation';
import { useEffect, useState } from 'react'
import MovieCard from './components/MovieCard.jsx'
import { useDebounce } from 'react-use'
import { getTrendingMovies, updateSearchCount } from './appwrite.js'

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [debounceSearchTerm, setDebounceSearchTerm] = useState('');
  useDebounce(() => setDebounceSearchTerm(searchTerm), 1500, [searchTerm])

  const fetchMovies = async (query = '') => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const endpoint = query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        :
        `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }
      const data = await response.json();
      if (data.Response === false) {
        setErrorMessage(data.Error || 'Failed to fetch movies');
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);
      if (query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    }
    catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies. Please try again later');
    }
    finally {
      setIsLoading(false);
    }

  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      setTrendingMovies(movies)
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  }

  const toggleTheme = () => {
  setIsDarkMode(!isDarkMode);
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  useEffect(() => {
    fetchMovies(debounceSearchTerm);
  }, [debounceSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, [])


  if (showIntro) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }
  return (
  <main data-theme={isDarkMode ? "dark" : "light"}>
    <div className="app-container">
      <div className="wrapper">
        {/* Logo */}
        <div className="logo-container">
          <img src="./chuckles-logo.png" alt="Chuckles Logo" className="logo" />
        </div>

        {/* Hero Section */}
        <section className="hero-section">
          <img src="./hero-img.png" alt="Hero Banner" className="hero-image" />
          <h1 className="hero-title">
            Discover <span className="gradient-span">Movies</span> You'll Enjoy<br />
            With <span className="gradient-span">Chuckles</span>
          </h1>
          
          {/* Search & Theme Toggle */}
          <div className="search-theme-wrapper">
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              <i className={isDarkMode ? "bi bi-sun" : "bi bi-moon"}></i>
            </button>
          </div>
        </section>

        {/* Trending Movies */}
        {trendingMovies.length > 0 && (
          <section className="trending-section">
            <h2 className="section-title">Trending Movies</h2>
            <ul className="trending-grid">
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id} className="trending-item">
                  <div className="trending-rank">{index + 1}</div>
                  <div className="trending-card">
                    <img src={movie.poster_url} alt={movie.title} className="trending-poster" />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* All Movies */}
        <section className="movies-section">
          <h2 className="section-title">All Movies</h2>
          {isLoading ? (
            <Spinner/>
          ) : errorMessage ? (
            <p className="error-message">{errorMessage}</p>
          ) : (
            <ul className="movies-grid">
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie}/>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  </main>
)
}

export default App
