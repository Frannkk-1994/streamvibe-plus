import React from 'react';
import MovieCard from '../../components/MovieCard/MovieCard.jsx';
import styles from './CategoryPage.module.css';

const CategoryPage = ({ categoryId, categoryName, movies, genres, onPlay }) => {
    return (
        <div className={styles.categoryPage}>
            <h1 className={styles.categoryTitle}>{categoryName}</h1>
            <div className={styles.categoryGrid}>
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} genres={genres} onPlay={onPlay} />
                ))}
            </div>
        </div>
    );
};

export default CategoryPage;