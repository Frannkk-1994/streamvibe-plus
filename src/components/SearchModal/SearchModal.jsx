import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api.js';
import MovieCard from '../MovieCard/MovieCard.jsx';
import styles from './SearchModal.module.css';

const SearchModal = ({ isOpen, onClose, onMovieSelect, genres }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    const searchMovies = async () => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            return;
        }

        try {
            setIsSearching(true);
            const response = await api.get('/search/movie', {
                params: { query: searchQuery }
            });
            setSearchResults(response.data.results.slice(0, 12));
        } catch (error) {
            console.error('Search error:', error);
        } finally {
            setIsSearching(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(searchMovies, 300);
        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    const handleMovieClick = (movie) => {
        onMovieSelect(movie);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className={styles.searchModalOverlay} onClick={onClose}>
            <div className={styles.searchModal} onClick={e => e.stopPropagation()}>
                <div className={styles.searchHeader}>
                    <input
                        type="text"
                        placeholder="Search movies..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                        autoFocus
                    />
                    <button className={styles.closeBtn} onClick={onClose}>✕</button>
                </div>
                <div className={styles.searchResults}>
                    {isSearching && <div>Searching...</div>}
                    {searchResults.length > 0 && (
                        <div className={styles.resultsGrid}>
                            {searchResults.map(movie => (
                                <MovieCard 
                                    key={movie.id} 
                                    movie={movie} 
                                    genres={genres} 
                                    onPlay={handleMovieClick} 
                                />
                            ))}
                        </div>
                    )}
                    {searchQuery && !isSearching && searchResults.length === 0 && (
                        <div className={styles.noResults}>No movies found</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SearchModal;