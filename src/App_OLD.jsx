import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    // TMDB API Configuration
    const API_KEY = 'c8f4e75150dc3e0c065f5bb5dd26a798';
    const BASE_URL = 'https://api.themoviedb.org/3';
    const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

    // API Functions
    const api = axios.create({
        baseURL: BASE_URL,
        params: {
            api_key: API_KEY,
        },
    });

    const getImageUrl = (path, size = 'w500') => {
        if (!path) return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMzMzIi8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTUwIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPg==';
        return `${IMAGE_BASE_URL}/${size}${path}`;
    };

    const getBackdropUrl = (path, size = 'w1280') => {
        if (!path) return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMF8xKSIvPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzBfMSIgeDE9IjAiIHkxPSIwIiB4Mj0iMTkyMCIgeTI9IjEwODAiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzAwN2JmZiIgc3RvcC1vcGFjaXR5PSIwLjIiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDAwMDAwIiBzdG9wLW9wYWNpdHk9IjAuOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPgo=';
        return `${IMAGE_BASE_URL}/${size}${path}`;
    };

    // Video Player Component
    const VideoPlayer = ({ movie, genres = {}, onClose }) => {
        const [isPlaying, setIsPlaying] = React.useState(false);
        const [isMuted, setIsMuted] = React.useState(true);
        const [currentTime, setCurrentTime] = React.useState(0);
        const [duration, setDuration] = React.useState(7200); // 2 hours default
        const [trailerKey, setTrailerKey] = React.useState(null);
        const [relatedMovies, setRelatedMovies] = React.useState([]);
        const [loading, setLoading] = React.useState(true);
        
        const year = movie.release_date ? new Date(movie.release_date).getFullYear() : '';
        const movieGenres = movie.genre_ids ? movie.genre_ids.slice(0, 3).map(id => genres[id]).filter(Boolean) : [];
        
        const getRatingBadge = () => {
            if (movie.adult) return 'R';
            const avgRating = movie.vote_average;
            if (avgRating >= 8) return 'PG';
            if (avgRating >= 6) return 'PG-13';
            return 'TV-MA';
        };

        const formatTime = (seconds) => {
            const hrs = Math.floor(seconds / 3600);
            const mins = Math.floor((seconds % 3600) / 60);
            const secs = Math.floor(seconds % 60);
            if (hrs > 0) {
                return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            }
            return `${mins}:${secs.toString().padStart(2, '0')}`;
        };

        const togglePlay = () => {
            setIsPlaying(!isPlaying);
            if (!isPlaying) {
                // Simulate video progress
                const interval = setInterval(() => {
                    setCurrentTime(prev => {
                        if (prev >= duration) {
                            clearInterval(interval);
                            setIsPlaying(false);
                            return duration;
                        }
                        return prev + 1;
                    });
                }, 1000);
            }
        };

        // Fetch trailer and related movies
        React.useEffect(() => {
            const fetchPlayerData = async () => {
                try {
                    setLoading(true);
                    
                    // Fetch trailer
                    const trailerResponse = await api.get(`/movie/${movie.id}/videos`);
                    const trailer = trailerResponse.data.results.find(
                        video => video.type === 'Trailer' && video.site === 'YouTube'
                    );
                    if (trailer) {
                        setTrailerKey(trailer.key);
                    }

                    // Fetch related movies
                    const relatedResponse = await api.get(`/movie/${movie.id}/similar`);
                    setRelatedMovies(relatedResponse.data.results.slice(0, 6));
                } catch (error) {
                    console.error('Error fetching player data:', error);
                } finally {
                    setLoading(false);
                }
            };

            fetchPlayerData();
        }, [movie.id]);

        React.useEffect(() => {
            const handleKeyPress = (e) => {
                if (e.key === 'Escape') onClose();
                if (e.key === ' ') {
                    e.preventDefault();
                    togglePlay();
                }
            };
            window.addEventListener('keydown', handleKeyPress);
            return () => window.removeEventListener('keydown', handleKeyPress);
        }, [onClose]);

        return (
            <div className="video-player-overlay">
                <div className="video-player-container">
                    <button className="close-player" onClick={onClose}>✕</button>
                    
                    <div className="video-screen">
                        {trailerKey ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=0&mute=1&controls=1&rel=0`}
                                title={`${movie.title} Trailer`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%'
                                }}
                            />
                        ) : (
                            <div 
                                className="video-placeholder"
                                style={{
                                    backgroundImage: `url(${getBackdropUrl(movie.backdrop_path || movie.poster_path, 'original')})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    width: '100%',
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative'
                                }}
                            >
                                <div className="video-overlay">
                                    <div className="video-center-controls">
                                        <button className="play-button-large" onClick={togglePlay}>
                                            {isPlaying ? '⏸️' : '▶️'}
                                        </button>
                                        <p className="demo-subtext" style={{color: 'white', textAlign: 'center', marginTop: '20px'}}>
                                            {loading ? 'Loading trailer...' : 'Trailer not available'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="video-controls">
                        <div className="controls-left">
                            <button className="control-btn" onClick={togglePlay}>
                                {isPlaying ? '⏸️' : '▶️'}
                            </button>
                            <button className="control-btn" onClick={() => setIsMuted(!isMuted)}>
                                {isMuted ? '🔇' : '🔊'}
                            </button>
                            <span className="time-display">
                                {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                        </div>
                        <div className="controls-right">
                            <button className="control-btn">⚙️</button>
                            <button className="control-btn" onClick={onClose}>⛶</button>
                        </div>
                    </div>

                    <div className="video-info">
                        <div className="video-details">
                            <h2 className="video-title">{movie.title}</h2>
                            <div className="video-metadata">
                                <span className="rating-badge">{getRatingBadge()}</span>
                                <span>{year}</span>
                                <span>{Math.floor(duration / 60)}m</span>
                                <span>4K Ultra HD</span>
                            </div>
                            <div className="video-genres">
                                {movieGenres.map((genre, index) => (
                                    <span key={index} className="genre-tag">{genre}</span>
                                ))}
                            </div>
                            <p className="video-description">{movie.overview}</p>
                            <div className="video-actions">
                                <button className="action-btn">+ Add to List</button>
                                <button className="action-btn">👍</button>
                                <button className="action-btn">👎</button>
                            </div>
                        </div>
                        <div className="more-like-this">
                            <h3>More Like This</h3>
                            {loading ? (
                                <p style={{color: '#999', fontSize: '14px'}}>Loading related movies...</p>
                            ) : (
                                <div className="related-movies-grid">
                                    {relatedMovies.map(relatedMovie => (
                                        <div key={relatedMovie.id} className="related-movie-item">
                                            <img 
                                                src={getImageUrl(relatedMovie.poster_path, 'w200')} 
                                                alt={relatedMovie.title}
                                                className="related-movie-poster"
                                                onError={(e) => {
                                                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDEwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjMzMzIi8+Cjx0ZXh0IHg9IjUwIiB5PSI3NSIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iIGZvbnQtc2l6ZT0iMTAiPk5vIEltYWdlPC90ZXh0Pgo8L3N2Zz4=';
                                                }}
                                            />
                                            <div className="related-movie-info">
                                                <h4 className="related-movie-title">{relatedMovie.title}</h4>
                                                <p className="related-movie-year">
                                                    {relatedMovie.release_date ? new Date(relatedMovie.release_date).getFullYear() : 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    // Auth Modal Component
    const AuthModal = ({ isOpen, type, onClose, onSwitchType }) => {
        const [formData, setFormData] = React.useState({
            email: '',
            password: '',
            confirmPassword: '',
            firstName: '',
            lastName: ''
        });

        const handleInputChange = (e) => {
            setFormData({
                ...formData,
                [e.target.name]: e.target.value
            });
        };

        const handleSubmit = (e) => {
            e.preventDefault();
            if (type === 'signup') {
                if (formData.password !== formData.confirmPassword) {
                    alert('Passwords do not match');
                    return;
                }
            }
            // Here you would typically send the data to your backend
            console.log(`${type} attempt:`, formData);
            alert(`${type === 'signin' ? 'Sign In' : 'Sign Up'} successful!`);
            onClose();
        };

        if (!isOpen) return null;

        return (
            <div className="auth-modal-overlay" onClick={onClose}>
                <div className="auth-modal" onClick={e => e.stopPropagation()}>
                    <button className="auth-close-btn" onClick={onClose}>✕</button>
                    <h2>{type === 'signin' ? 'Sign In' : 'Sign Up'}</h2>
                    
                    <form className="auth-form" onSubmit={handleSubmit}>
                        {type === 'signup' && (
                            <>
                                <div className="form-group">
                                    <label htmlFor="firstName">First Name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your first name"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your last name"
                                        required
                                    />
                                </div>
                            </>
                        )}
                        
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                        
                        {type === 'signup' && (
                            <div className="form-group">
                                <label htmlFor="confirmPassword">Confirm Password</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleInputChange}
                                    placeholder="Confirm your password"
                                    required
                                />
                            </div>
                        )}
                        
                        <button type="submit" className="auth-submit-btn">
                            {type === 'signin' ? 'Sign In' : 'Create Account'}
                        </button>
                    </form>
                    
                    <div className="auth-switch">
                        {type === 'signin' ? (
                            <p>Don't have an account? <button onClick={() => onSwitchType('signup')}>Sign Up</button></p>
                        ) : (
                            <p>Already have an account? <button onClick={() => onSwitchType('signin')}>Sign In</button></p>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    // Search Component
    const SearchComponent = ({ onMovieSelect }) => {
        const [searchQuery, setSearchQuery] = React.useState('');
        const [searchResults, setSearchResults] = React.useState([]);
        const [isSearching, setIsSearching] = React.useState(false);
        const [showResults, setShowResults] = React.useState(false);

        React.useEffect(() => {
            const searchMovies = async () => {
                if (searchQuery.length < 2) {
                    setSearchResults([]);
                    setShowResults(false);
                    return;
                }

                setIsSearching(true);
                try {
                    const response = await api.get('/search/movie', {
                        params: { query: searchQuery }
                    });
                    setSearchResults(response.data.results.slice(0, 8));
                    setShowResults(true);
                } catch (error) {
                    console.error('Search error:', error);
                    setSearchResults([]);
                } finally {
                    setIsSearching(false);
                }
            };

            const timeoutId = setTimeout(searchMovies, 300);
            return () => clearTimeout(timeoutId);
        }, [searchQuery]);

        const handleMovieClick = (movie) => {
            setSearchQuery('');
            setShowResults(false);
            onMovieSelect(movie);
        };

        return (
            <div className="search-container">
                <div className="search-icon">🔍</div>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => setTimeout(() => setShowResults(false), 200)}
                    onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
                />
                
                {showResults && searchResults.length > 0 && (
                    <div className="search-results">
                        {searchResults.map(movie => (
                            <div 
                                key={movie.id} 
                                className="search-result-item"
                                onClick={() => handleMovieClick(movie)}
                            >
                                <img 
                                    src={getImageUrl(movie.poster_path, 'w92')} 
                                    alt={movie.title}
                                    className="search-result-poster"
                                    onError={(e) => {
                                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA0MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjMzMzIi8+Cjx0ZXh0IHg9IjIwIiB5PSIzMCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iIGZvbnQtc2l6ZT0iOCI+Tm88L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSI0MCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iIGZvbnQtc2l6ZT0iOCI+SW1hZ2U8L3RleHQ+Cjwvc3ZnPgo=';
                                    }}
                                />
                                <div className="search-result-info">
                                    <h4 className="search-result-title">{movie.title}</h4>
                                    <p className="search-result-year">
                                        {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    // Movie Card Component (Netflix-style)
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
            <div className="movie-card" onClick={() => onPlay && onPlay(movie)}>
                <img 
                    src={getImageUrl(movie.poster_path)} 
                    alt={movie.title}
                    className="movie-poster"
                    onError={(e) => {
                        e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMzMzIi8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTUwIiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Tm8gSW1hZ2U8L3RleHQ+Cjwvc3ZnPg==';
                    }}
                />
                <div className="movie-info">
                    <div className="movie-title">{movie.title}</div>
                    <div className="movie-metadata">
                        <span className="match-percentage">{matchPercentage}% Match</span>
                        <span className="movie-rating">{getRatingBadge()}</span>
                        {year && <span className="movie-duration">{year}</span>}
                        <span className="movie-duration">{duration}m</span>
                    </div>
                    {movieGenres.length > 0 && (
                        <div className="movie-genres">
                            {movieGenres.map((genre, index) => (
                                <span key={index} className="genre-tag">{genre}</span>
                            ))}
                        </div>
                    )}
                    {movie.overview && (
                        <div className="movie-overview">{movie.overview}</div>
                    )}
                </div>
            </div>
        );
    };

    // Hero Section Component
    const HeroSection = ({ featuredMovie, genres = {}, onPlay }) => {
        if (!featuredMovie) return null;
        
        const year = featuredMovie.release_date ? new Date(featuredMovie.release_date).getFullYear() : '';
        const matchPercentage = Math.floor(featuredMovie.vote_average * 10) || 95;
        const duration = Math.floor(Math.random() * 60) + 90;
        const movieGenres = featuredMovie.genre_ids ? featuredMovie.genre_ids.slice(0, 3).map(id => genres[id]).filter(Boolean) : [];
        
        const getRatingBadge = () => {
            if (featuredMovie.adult) return 'R';
            const avgRating = featuredMovie.vote_average;
            if (avgRating >= 8) return 'PG';
            if (avgRating >= 6) return 'PG-13';
            return 'TV-MA';
        };

        // Debug hero background image
        const backgroundImage = getBackdropUrl(featuredMovie.backdrop_path || featuredMovie.poster_path, 'original');
        console.log('=== HERO DEBUG ===');
        console.log('Hero movie:', featuredMovie.title);
        console.log('backdrop_path:', featuredMovie.backdrop_path);
        console.log('poster_path:', featuredMovie.poster_path);
        console.log('Final background image URL:', backgroundImage);
        console.log('================');
        
        return (
            <div className="hero-section">
                <div 
                    className="hero-background"
                    style={{
                        backgroundImage: `url("${backgroundImage}")`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}
                ></div>
                <div className="hero-content">
                    <h1 className="hero-title">{featuredMovie.title}</h1>
                    <div className="hero-metadata">
                        <span className="match-score">{matchPercentage}% Match</span>
                        <span>{getRatingBadge()}</span>
                        <span>{year}</span>
                        <span>{duration}m</span>
                        <span>4K Ultra HD</span>
                    </div>
                    <p className="hero-description">
                        {featuredMovie.overview || 'Discover amazing content on StreamVibe+. Stream your favorite movies and shows anytime, anywhere.'}
                    </p>
                    <div className="hero-buttons">
                        <button className="play-btn" onClick={() => onPlay && onPlay(featuredMovie)}>
                            ▶️ Play
                        </button>
                        <button className="list-btn">
                            ➕ My List
                        </button>
                        <button className="info-btn">
                            ℹ️ More Info
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    // Content Row Component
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
            <div className="content-row">
                <h2 className="section-title">{title}</h2>
                {loading && <div className="loading">Loading content...</div>}
                {error && <div className="error">Error loading content: {error}</div>}
                {displayMovies.length > 0 && (
                    <div className="movies-container">
                        {!showAll && canGoPrev && (
                            <button className="carousel-btn prev" onClick={handlePrev}>
                                ◀
                            </button>
                        )}
                        <div className="movies-row">
                            {displayMovies.map(movie => (
                                <MovieCard key={movie.id} movie={movie} genres={genres} onPlay={onPlay} />
                            ))}
                        </div>
                        {!showAll && canGoNext && (
                            <button className="carousel-btn next" onClick={handleNext}>
                                ▶
                            </button>
                        )}
                    </div>
                )}
            </div>
        );
    };

    // Header Component
    const Header = ({ currentPage, setCurrentPage, onMovieSelect, onAuthModalOpen }) => {
        const [scrollProgress, setScrollProgress] = useState(0);

        useEffect(() => {
            const updateScrollProgress = () => {
                const scrollPx = document.documentElement.scrollTop;
                const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (scrollPx / winHeightPx) * 100;
                setScrollProgress(scrolled);
            };

            window.addEventListener('scroll', updateScrollProgress);
            return () => window.removeEventListener('scroll', updateScrollProgress);
        }, []);

        const categories = [
            { id: 'trending', name: 'Trending Now' },
            { id: 'popular', name: 'Popular on StreamVibe+' },
            { id: 'top-rated', name: 'Top Rated Movies' },
            { id: 'action', name: 'Action Movies' },
            { id: 'comedy', name: 'Comedy' },
            { id: 'drama', name: 'Drama' },
            { id: 'horror', name: 'Horror' }
        ];

        return (
            <>
                <div className="scroll-progress" style={{width: `${scrollProgress}%`}}></div>
                <header className="header">
                    <div className="header-content">
                        <div className="logo">StreamVibe+</div>
                        <nav>
                            <ul className="nav-links">
                                <li><a href="#" className={currentPage === 'home' ? 'nav-link active' : 'nav-link'} onClick={() => setCurrentPage('home')}>Home</a></li>
                                <li className="categories-dropdown">
                                    <a href="#" className="nav-link">
                                        Categories ▼
                                    </a>
                                    <div className="dropdown-menu">
                                        {categories.map(category => (
                                            <button 
                                                key={category.id}
                                                className="dropdown-item"
                                                onClick={() => setCurrentPage(`category-${category.id}`)}
                                            >
                                                {category.name}
                                            </button>
                                        ))}
                                    </div>
                                </li>
                                <li><a href="#" className="nav-link" onClick={() => setCurrentPage('test')}>Test</a></li>
                            </ul>
                        </nav>
                        <div className="user-actions">
                            <SearchComponent onMovieSelect={onMovieSelect} />
                            <button className="sign-in-btn" onClick={() => onAuthModalOpen('signin')}>Sign In</button>
                            <button className="sign-up-btn" onClick={() => onAuthModalOpen('signup')}>Sign Up</button>
                        </div>
                    </div>
                </header>
            </>
        );
    };

    // Category Page Component
    const CategoryPage = ({ categoryId, categoryName, movies, genres, onPlay }) => {
        if (movies.length === 0) {
            return (
                <div className="category-page">
                    <h1 className="category-title">{categoryName}</h1>
                    <div style={{textAlign: 'center', padding: '3rem', color: '#666'}}>
                        Loading {categoryName.toLowerCase()}...
                    </div>
                </div>
            );
        }

        return (
            <div className="category-page">
                <h1 className="category-title">{categoryName}</h1>
                <div className="category-grid">
                    {movies.slice(0, 12).map(movie => (
                        <MovieCard key={movie.id} movie={movie} genres={genres} onPlay={onPlay} />
                    ))}
                </div>
            </div>
        );
    };

    // Debug Page Component
    const DebugPage = () => {
        return (
            <div className="content-sections">
                <h1 style={{marginBottom: '2rem'}}>Debug Information</h1>
                <div className="debug-info">
                    <p><strong>API_KEY:</strong> {API_KEY ? `"${API_KEY}"` : 'NOT FOUND'}</p>
                    <p><strong>BASE_URL:</strong> {BASE_URL}</p>
                    <p><strong>IMAGE_BASE_URL:</strong> {IMAGE_BASE_URL}</p>
                    <p><strong>Status:</strong> API Configuration Active</p>
                </div>
            </div>
        );
    };

    // Test Page Component
    const TestPage = ({ onPlay }) => {
        const [movies, setMovies] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);

        useEffect(() => {
            const fetchMovies = async () => {
                try {
                    console.log('Testing API connection...');
                    const response = await api.get('/movie/popular');
                    console.log('API Response:', response.data);
                    setMovies(response.data.results.slice(0, 8));
                } catch (err) {
                    console.error('API Error:', err);
                    setError(err.response?.data?.status_message || err.message);
                } finally {
                    setLoading(false);
                }
            };

            fetchMovies();
        }, []);

        return (
            <div className="content-sections">
                <h1 style={{marginBottom: '2rem'}}>API Connection Test</h1>
                <ContentRow 
                    title="Test - Popular Movies" 
                    movies={movies} 
                    genres={{}}
                    loading={loading}
                    error={error}
                    onPlay={onPlay}
                />
            </div>
        );
    };

    // Main App Component
    const [currentPage, setCurrentPage] = useState('home');
    const [featuredMovie, setFeaturedMovie] = useState(null);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [actionMovies, setActionMovies] = useState([]);
    const [comedyMovies, setComedyMovies] = useState([]);
    const [dramaMovies, setDramaMovies] = useState([]);
    const [horrorMovies, setHorrorMovies] = useState([]);
    const [genres, setGenres] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentVideoPlayer, setCurrentVideoPlayer] = useState(null);
    const [authModal, setAuthModal] = useState({ isOpen: false, type: 'signin' });

    useEffect(() => {
        const fetchData = async () => {
            try {
                console.log('Fetching all movie data...');
                
                // Fetch genres first
                const genresResponse = await api.get('/genre/movie/list');
                const genresMap = {};
                genresResponse.data.genres.forEach(genre => {
                    genresMap[genre.id] = genre.name;
                });
                setGenres(genresMap);
                console.log('Genres loaded:', genresMap);

                // Fetch all movie categories simultaneously
                const [trending, popular, topRated, action, comedy, drama, horror] = await Promise.all([
                    api.get('/trending/movie/day'),
                    api.get('/movie/popular'),
                    api.get('/movie/top_rated'),
                    api.get('/discover/movie', { params: { with_genres: 28 } }), // Action
                    api.get('/discover/movie', { params: { with_genres: 35 } }), // Comedy
                    api.get('/discover/movie', { params: { with_genres: 18 } }), // Drama
                    api.get('/discover/movie', { params: { with_genres: 27 } })  // Horror
                ]);

                // Set featured movie (first trending movie)
                setFeaturedMovie(trending.data.results[0]);
                
                // Set all movie categories - 12 movies each
                setTrendingMovies(trending.data.results.slice(1, 13)); // Skip first one used for hero
                setPopularMovies(popular.data.results.slice(0, 12));
                setTopRatedMovies(topRated.data.results.slice(0, 12));
                setActionMovies(action.data.results.slice(0, 12));
                setComedyMovies(comedy.data.results.slice(0, 12));
                setDramaMovies(drama.data.results.slice(0, 12));
                setHorrorMovies(horror.data.results.slice(0, 12));

                console.log('All data loaded successfully');
            } catch (err) {
                console.error('Error fetching data:', err);
                setError(err.response?.data?.status_message || err.message);
            } finally {
                setLoading(false);
            }
        };

        if (currentPage === 'home' || currentPage.startsWith('category-')) {
            fetchData();
        }
    }, [currentPage]);

    const handlePlayMovie = (movie) => {
        setCurrentVideoPlayer(movie);
    };

    const handleCloseVideoPlayer = () => {
        setCurrentVideoPlayer(null);
    };

    const handleAuthModalOpen = (type) => {
        setAuthModal({ isOpen: true, type });
    };

    const handleAuthModalClose = () => {
        setAuthModal({ isOpen: false, type: 'signin' });
    };

    const handleAuthModalSwitchType = (type) => {
        setAuthModal({ isOpen: true, type });
    };

    const handleMovieSelectFromSearch = (movie) => {
        setCurrentVideoPlayer(movie);
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'debug':
                return <DebugPage />;
            case 'test':
                return <TestPage onPlay={handlePlayMovie} />;
            case 'category-trending':
                return <CategoryPage categoryId="trending" categoryName="Trending Now" movies={trendingMovies} genres={genres} onPlay={handlePlayMovie} />;
            case 'category-popular':
                return <CategoryPage categoryId="popular" categoryName="Popular on StreamVibe+" movies={popularMovies} genres={genres} onPlay={handlePlayMovie} />;
            case 'category-top-rated':
                return <CategoryPage categoryId="top-rated" categoryName="Top Rated Movies" movies={topRatedMovies} genres={genres} onPlay={handlePlayMovie} />;
            case 'category-action':
                return <CategoryPage categoryId="action" categoryName="Action Movies" movies={actionMovies} genres={genres} onPlay={handlePlayMovie} />;
            case 'category-comedy':
                return <CategoryPage categoryId="comedy" categoryName="Comedy" movies={comedyMovies} genres={genres} onPlay={handlePlayMovie} />;
            case 'category-drama':
                return <CategoryPage categoryId="drama" categoryName="Drama" movies={dramaMovies} genres={genres} onPlay={handlePlayMovie} />;
            case 'category-horror':
                return <CategoryPage categoryId="horror" categoryName="Horror" movies={horrorMovies} genres={genres} onPlay={handlePlayMovie} />;
            default:
                return (
                    <>
                        <HeroSection featuredMovie={featuredMovie} genres={genres} onPlay={handlePlayMovie} />
                        <div className="content-sections">
                            <ContentRow 
                                title="Trending Now" 
                                movies={trendingMovies} 
                                genres={genres}
                                loading={loading}
                                error={error}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Popular on StreamVibe+" 
                                movies={popularMovies} 
                                genres={genres}
                                loading={false}
                                error={null}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Top Rated Movies" 
                                movies={topRatedMovies} 
                                genres={genres}
                                loading={false}
                                error={null}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Action Movies" 
                                movies={actionMovies} 
                                genres={genres}
                                loading={false}
                                error={null}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Comedy" 
                                movies={comedyMovies} 
                                genres={genres}
                                loading={false}
                                error={null}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Drama" 
                                movies={dramaMovies} 
                                genres={genres}
                                loading={false}
                                error={null}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Horror" 
                                movies={horrorMovies} 
                                genres={genres}
                                loading={false}
                                error={null}
                                onPlay={handlePlayMovie}
                            />
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="app">
            <Header 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage} 
                onMovieSelect={handleMovieSelectFromSearch}
                onAuthModalOpen={handleAuthModalOpen}
            />
            <main>
                {renderPage()}
            </main>
            {currentVideoPlayer && (
                <VideoPlayer 
                    movie={currentVideoPlayer}
                    genres={genres}
                    onClose={handleCloseVideoPlayer}
                />
            )}
            <AuthModal 
                isOpen={authModal.isOpen}
                type={authModal.type}
                onClose={handleAuthModalClose}
                onSwitchType={handleAuthModalSwitchType}
            />
        </div>
    );
}

export default App;