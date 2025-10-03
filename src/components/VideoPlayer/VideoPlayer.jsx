import React, { useState, useEffect } from 'react';
import { api, getBackdropUrl, getImageUrl } from '../../utils/api.js';
import styles from './VideoPlayer.module.css';

const VideoPlayer = ({ movie, genres = {}, onClose }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(7200);
    const [trailerKey, setTrailerKey] = useState(null);
    const [relatedMovies, setRelatedMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    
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

    useEffect(() => {
        const fetchPlayerData = async () => {
            try {
                setLoading(true);
                const trailerResponse = await api.get(`/movie/${movie.id}/videos`);
                const trailer = trailerResponse.data.results.find(
                    video => video.type === 'Trailer' && video.site === 'YouTube'
                );
                if (trailer) {
                    setTrailerKey(trailer.key);
                }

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

    useEffect(() => {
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
        <div className={styles.videoPlayerOverlay}>
            <div className={styles.videoPlayerContainer}>
                <button className={styles.closePlayer} onClick={onClose}>✕</button>
                
                <div className={styles.videoScreen}>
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
                            className={styles.videoPlaceholder}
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
                            <div className={styles.videoOverlay}>
                                <div className={styles.videoCenterControls}>
                                    <button className={styles.playButtonLarge} onClick={togglePlay}>
                                        {isPlaying ? '⏸️' : '▶️'}
                                    </button>
                                    <p className={styles.demoSubtext}>
                                        {loading ? 'Loading trailer...' : 'Trailer not available'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className={styles.videoInfo}>
                    <div className={styles.videoDetails}>
                        <h2 className={styles.videoTitle}>{movie.title}</h2>
                        <div className={styles.videoMetadata}>
                            <span className={styles.ratingBadge}>{getRatingBadge()}</span>
                            <span>{year}</span>
                            <span>{Math.floor(duration / 60)}m</span>
                            <span>4K Ultra HD</span>
                        </div>
                        <p className={styles.videoDescription}>{movie.overview}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoPlayer;