import React from 'react';
import { API_KEY, BASE_URL, IMAGE_BASE_URL } from '../../constants/config.js';
import styles from './DebugPage.module.css';

const DebugPage = () => {
    return (
        <div className={styles.contentSections}>
            <h1 style={{marginBottom: '2rem'}}>Debug Information</h1>
            <div className={styles.debugInfo}>
                <p><strong>API_KEY:</strong> {API_KEY ? `"${API_KEY}"` : 'NOT FOUND'}</p>
                <p><strong>BASE_URL:</strong> {BASE_URL}</p>
                <p><strong>IMAGE_BASE_URL:</strong> {IMAGE_BASE_URL}</p>
                <p><strong>Status:</strong> API Configuration Active</p>
            </div>
        </div>
    );
};

export default DebugPage;