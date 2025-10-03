import React from 'react';
import { getBackdropUrl } from '../../utils/api.js';
import styles from './HeroSection.module.css';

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
        <div className={styles.heroSection}>
            <div 
                className={styles.heroBackground}
                style={{
                    backgroundImage: `url("${backgroundImage}")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            ></div>
            <div className={styles.heroContent}>
                <h1 className={styles.heroTitle}>{featuredMovie.title}</h1>
                <div className={styles.heroMetadata}>
                    <span className={styles.matchScore}>{matchPercentage}% Match</span>
                    <span>{getRatingBadge()}</span>
                    <span>{year}</span>
                    <span>{duration}m</span>
                    <span>4K Ultra HD</span>
                </div>
                <p className={styles.heroDescription}>
                    {featuredMovie.overview || 'Discover amazing content on StreamVibe+. Stream your favorite movies and shows anytime, anywhere.'}
                </p>
                <div className={styles.heroButtons}>
                    <button className={styles.playBtn} onClick={() => onPlay && onPlay(featuredMovie)}>
                        ▶️ Play
                    </button>
                    <button className={styles.listBtn}>
                        ➕ My List
                    </button>
                    <button className={styles.infoBtn}>
                        ℹ️ More Info
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;