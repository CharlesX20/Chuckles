import React from "react";

const MovieCard = ({ movie: { title, vote_average, poster_path, release_date, original_language } }) => {
    return (
        <div className="movie-card">
            <img 
                src={poster_path ? `https://image.tmdb.org/t/p/w500/${poster_path}` : '/no-movie.png'} 
                alt={title} 
                className="movie-poster"
            />
            <div className="movie-info">
                <h3 className="movie-title">{title}</h3>
                <div className="movie-meta">
                    <div className="rating">
                        <i className="bi bi-star-fill"></i>
                        <span>{vote_average ? vote_average.toFixed(1) : 'N/A'}</span>
                    </div>
                    <span className="meta-separator">•</span>
                    <span className="language">{original_language}</span>
                    <span className="meta-separator">•</span>
                    <span className="year">
                        {release_date ? release_date.split('-')[0] : 'N/A'}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default MovieCard