import React, { useState } from 'react';
import MovieCard from '../MovieCard/MovieCard.jsx';
import styles from './ContentRow.module.css';

const ContentRow = ({ title, movies, genres, loading, error, showAll = false, onPlay }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const itemsPerPage = 7;
    const totalMovies = movies.length; // Usar la cantidad real de películas
    const maxIndex = Math.max(0, totalMovies - itemsPerPage);
    
    const displayMovies = showAll 
        ? movies.slice(0, 12) 
        : movies.slice(currentIndex, currentIndex + itemsPerPage);

    const handlePrev = () => {
        setCurrentIndex(Math.max(0, currentIndex - 1));
    };

    const handleNext = () => {
        setCurrentIndex(Math.min(maxIndex, currentIndex + 1));
    };

    const canGoPrev = currentIndex > 0;
    const canGoNext = currentIndex < maxIndex;
    
    return (
        <div className={styles.contentRow}>
            <h2 className={styles.sectionTitle}>{title}</h2>
            {loading && <div className={styles.loading}>Loading content...</div>}
            {error && <div className={styles.error}>Error loading content: {error}</div>}
            {displayMovies.length > 0 && (
                <div className={styles.moviesContainer}>
                    {!showAll && canGoPrev && (
                        <button className={`${styles.carouselBtn} ${styles.prev}`} onClick={handlePrev}>
                            ◀
                        </button>
                    )}
                    <div className={styles.moviesRow}>
                        {displayMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} genres={genres} onPlay={onPlay} />
                        ))}
                    </div>
                    {!showAll && canGoNext && (
                        <button className={`${styles.carouselBtn} ${styles.next}`} onClick={handleNext}>
                            ▶
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default ContentRow;