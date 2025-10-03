import React from 'react';
import { getImageUrl } from '../../utils/api.js';
import styles from './MovieCard.module.css';

const MovieCard = ({ movie, genres = {}, onPlay }) => {
    const year = movie.release_date ? new Date(movie.release_date).getFullYear() : '';
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '0.0';
    const matchPercentage = Math.floor(movie.vote_average * 10) || Math.floor(Math.random() * 30) + 70;
    const movieGenres = movie.genre_ids ? movie.genre_ids.slice(0, 2).map(id => genres[id]).filter(Boolean) : [];
    const duration = Math.floor(Math.random() * 60) + 90; // Random duration between 90-150 minutes
    
    // Determine rating badge
    const getRatingBadge = () => {
        if (movie.adult) return 'R';
        const avgRating = movie.vote_average;
        if (avgRating >= 8) return 'PG';
        if (avgRating >= 6) return 'PG-13';
        return 'TV-MA';
    };
    
    return (
        <div className={styles.movieCard} onClick={() => onPlay && onPlay(movie)}>
            <img 
                src={getImageUrl(movie.poster_path)} 
                alt={movie.title}
                className={styles.moviePoster}
                onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMzMzIi8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTUwIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPg==';
                }}
            />
            <div className={styles.movieInfo}>
                <div className={styles.movieTitle}>{movie.title}</div>
                <div className={styles.movieMetadata}>
                    <span className={styles.matchPercentage}>{matchPercentage}% Match</span>
                    <span className={styles.movieRating}>{getRatingBadge()}</span>
                    {year && <span className={styles.movieDuration}>{year}</span>}
                    <span className={styles.movieDuration}>{duration}m</span>
                </div>
                {movieGenres.length > 0 && (
                    <div className={styles.movieGenres}>
                        {movieGenres.map((genre, index) => (
                            <span key={index} className={styles.genreTag}>{genre}</span>
                        ))}
                    </div>
                )}
                {movie.overview && (
                    <div className={styles.movieOverview}>{movie.overview}</div>
                )}
            </div>
        </div>
    );
};

export default MovieCard;