import React, { useState, useEffect } from 'react';
import { api } from './utils/api.js';

// Components
import VideoPlayer from './components/VideoPlayer/VideoPlayer.jsx';
import MovieCard from './components/MovieCard/MovieCard.jsx';
import HeroSection from './components/HeroSection/HeroSection.jsx';
import ContentRow from './components/ContentRow/ContentRow.jsx';
import Header from './components/Header/Header.jsx';
import AuthModal from './components/AuthModal/AuthModal.jsx';
import SearchModal from './components/SearchModal/SearchModal.jsx';

// Pages
import TestPage from './pages/TestPage/TestPage.jsx';
import CategoryPage from './pages/CategoryPage/CategoryPage.jsx';
import DebugPage from './pages/DebugPage/DebugPage.jsx';

function App() {
    // Main App State
    const [currentPage, setCurrentPage] = useState('home');
    const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [authModalType, setAuthModalType] = useState(null);
    const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

    // Data State
    const [genres, setGenres] = useState({});
    const [featuredMovie, setFeaturedMovie] = useState(null);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [actionMovies, setActionMovies] = useState([]);
    const [comedyMovies, setComedyMovies] = useState([]);
    const [dramaMovies, setDramaMovies] = useState([]);
    const [horrorMovies, setHorrorMovies] = useState([]);

    // Loading States
    const [trendingLoading, setTrendingLoading] = useState(true);
    const [popularLoading, setPopularLoading] = useState(true);
    const [topRatedLoading, setTopRatedLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(true);
    const [comedyLoading, setComedyLoading] = useState(true);
    const [dramaLoading, setDramaLoading] = useState(true);
    const [horrorLoading, setHorrorLoading] = useState(true);

    // Error States
    const [trendingError, setTrendingError] = useState(null);
    const [popularError, setPopularError] = useState(null);
    const [topRatedError, setTopRatedError] = useState(null);
    const [actionError, setActionError] = useState(null);
    const [comedyError, setComedyError] = useState(null);
    const [dramaError, setDramaError] = useState(null);
    const [horrorError, setHorrorError] = useState(null);

    // Event Handlers
    const handlePlayMovie = (movie) => {
        setSelectedMovie(movie);
        setIsVideoPlayerOpen(true);
    };

    const handleCloseVideoPlayer = () => {
        setIsVideoPlayerOpen(false);
        setSelectedMovie(null);
    };

    const handleAuthModalOpen = (type) => {
        setAuthModalType(type);
    };

    const handleAuthModalClose = () => {
        setAuthModalType(null);
    };

    const handleSearchModalOpen = () => {
        setIsSearchModalOpen(true);
    };

    const handleSearchModalClose = () => {
        setIsSearchModalOpen(false);
    };

    // Fetch Functions
    const fetchGenres = async () => {
        try {
            const response = await api.get('/genre/movie/list');
            const genreMap = {};
            response.data.genres.forEach(genre => {
                genreMap[genre.id] = genre.name;
            });
            setGenres(genreMap);
        } catch (error) {
            console.error('Error fetching genres:', error);
        }
    };

    const fetchTrendingMovies = async () => {
        try {
            setTrendingLoading(true);
            const response = await api.get('/trending/movie/week');
            setTrendingMovies(response.data.results.slice(0, 12));
            if (!featuredMovie && response.data.results.length > 0) {
                setFeaturedMovie(response.data.results[0]);
            }
        } catch (error) {
            setTrendingError(error.message);
        } finally {
            setTrendingLoading(false);
        }
    };

    const fetchPopularMovies = async () => {
        try {
            setPopularLoading(true);
            const response = await api.get('/movie/popular');
            setPopularMovies(response.data.results.slice(0, 12));
        } catch (error) {
            setPopularError(error.message);
        } finally {
            setPopularLoading(false);
        }
    };

    const fetchTopRatedMovies = async () => {
        try {
            setTopRatedLoading(true);
            const response = await api.get('/movie/top_rated');
            setTopRatedMovies(response.data.results.slice(0, 12));
        } catch (error) {
            setTopRatedError(error.message);
        } finally {
            setTopRatedLoading(false);
        }
    };

    const fetchActionMovies = async () => {
        try {
            setActionLoading(true);
            const response = await api.get('/discover/movie', {
                params: { with_genres: '28' }
            });
            setActionMovies(response.data.results.slice(0, 12));
        } catch (error) {
            setActionError(error.message);
        } finally {
            setActionLoading(false);
        }
    };

    const fetchComedyMovies = async () => {
        try {
            setComedyLoading(true);
            const response = await api.get('/discover/movie', {
                params: { with_genres: '35' }
            });
            setComedyMovies(response.data.results.slice(0, 12));
        } catch (error) {
            setComedyError(error.message);
        } finally {
            setComedyLoading(false);
        }
    };

    const fetchDramaMovies = async () => {
        try {
            setDramaLoading(true);
            const response = await api.get('/discover/movie', {
                params: { with_genres: '18' }
            });
            setDramaMovies(response.data.results.slice(0, 12));
        } catch (error) {
            setDramaError(error.message);
        } finally {
            setDramaLoading(false);
        }
    };

    const fetchHorrorMovies = async () => {
        try {
            setHorrorLoading(true);
            const response = await api.get('/discover/movie', {
                params: { with_genres: '27' }
            });
            setHorrorMovies(response.data.results.slice(0, 12));
        } catch (error) {
            setHorrorError(error.message);
        } finally {
            setHorrorLoading(false);
        }
    };

    // Effects
    useEffect(() => {
        fetchGenres();
        fetchTrendingMovies();
        fetchPopularMovies();
        fetchTopRatedMovies();
        fetchActionMovies();
        fetchComedyMovies();
        fetchDramaMovies();
        fetchHorrorMovies();
    }, []);

    // Page Rendering
    const renderPage = () => {
        switch (currentPage) {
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
                                loading={trendingLoading}
                                error={trendingError}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Popular on StreamVibe+" 
                                movies={popularMovies} 
                                genres={genres}
                                loading={popularLoading}
                                error={popularError}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Top Rated Movies" 
                                movies={topRatedMovies} 
                                genres={genres}
                                loading={topRatedLoading}
                                error={topRatedError}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Action Movies" 
                                movies={actionMovies} 
                                genres={genres}
                                loading={actionLoading}
                                error={actionError}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Comedy" 
                                movies={comedyMovies} 
                                genres={genres}
                                loading={comedyLoading}
                                error={comedyError}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Drama" 
                                movies={dramaMovies} 
                                genres={genres}
                                loading={dramaLoading}
                                error={dramaError}
                                onPlay={handlePlayMovie}
                            />
                            <ContentRow 
                                title="Horror" 
                                movies={horrorMovies} 
                                genres={genres}
                                loading={horrorLoading}
                                error={horrorError}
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
                onMovieSelect={handlePlayMovie}
                onAuthModalOpen={handleAuthModalOpen}
                onSearchModalOpen={handleSearchModalOpen}
            />
            
            {renderPage()}
            
            {isVideoPlayerOpen && selectedMovie && (
                <VideoPlayer 
                    movie={selectedMovie} 
                    genres={genres} 
                    onClose={handleCloseVideoPlayer} 
                />
            )}
            
            <AuthModal 
                isOpen={!!authModalType} 
                type={authModalType} 
                onClose={handleAuthModalClose} 
                onSwitchType={setAuthModalType} 
            />
            
            <SearchModal 
                isOpen={isSearchModalOpen} 
                onClose={handleSearchModalClose} 
                onMovieSelect={handlePlayMovie} 
                genres={genres} 
            />
        </div>
    );
}

export default App;