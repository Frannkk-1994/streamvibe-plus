import React, { useState, useEffect } from 'react';
import SearchModal from '../SearchModal/SearchModal.jsx';
import styles from './Header.module.css';

const Header = ({ currentPage, setCurrentPage, onMovieSelect, onAuthModalOpen, onSearchModalOpen }) => {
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
            <div className={styles.scrollProgress} style={{width: `${scrollProgress}%`}}></div>
            <header className={styles.header}>
                <div className={styles.headerContent}>
                    <div className={styles.logo}>StreamVibe+</div>
                    <nav>
                        <ul className={styles.navLinks}>
                            <li><a href="#" className={currentPage === 'home' ? `${styles.navLink} ${styles.active}` : styles.navLink} onClick={() => setCurrentPage('home')}>Home</a></li>
                            <li className={styles.categoriesDropdown}>
                                <a href="#" className={styles.navLink}>Categories ▼</a>
                                <div className={styles.dropdown}>
                                    {categories.map((category) => (
                                        <button
                                            key={category.id}
                                            className={styles.dropdownItem}
                                            onClick={() => setCurrentPage(`category-${category.id}`)}
                                        >
                                            {category.name}
                                        </button>
                                    ))}
                                </div>
                            </li>
                            <li><a href="#" className={styles.navLink} onClick={() => setCurrentPage('test')}>Test</a></li>
                        </ul>
                    </nav>
                    <div className={styles.userActions}>
                        <button className={styles.searchBtn} onClick={onSearchModalOpen}>🔍</button>
                        <button className={styles.signInBtn} onClick={() => onAuthModalOpen('signin')}>Sign In</button>
                        <button className={styles.signUpBtn} onClick={() => onAuthModalOpen('signup')}>Sign Up</button>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;