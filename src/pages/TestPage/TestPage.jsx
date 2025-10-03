import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api.js';
import ContentRow from '../../components/ContentRow/ContentRow.jsx';
import styles from './TestPage.module.css';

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
        <div className={styles.contentSections}>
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

export default TestPage;