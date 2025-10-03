import React, { useState } from 'react';
import styles from './AuthModal.module.css';

const AuthModal = ({ isOpen, type, onClose, onSwitchType }) => {
    const [formData, setFormData] = useState({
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
        console.log(`${type} attempt:`, formData);
        alert(`${type === 'signin' ? 'Sign In' : 'Sign Up'} successful!`);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className={styles.authModalOverlay} onClick={onClose}>
            <div className={styles.authModal} onClick={e => e.stopPropagation()}>
                <button className={styles.authCloseBtn} onClick={onClose}>✕</button>
                <h2>{type === 'signin' ? 'Sign In' : 'Sign Up'}</h2>
                
                <form className={styles.authForm} onSubmit={handleSubmit}>
                    {type === 'signup' && (
                        <>
                            <div className={styles.formGroup}>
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
                            <div className={styles.formGroup}>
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
                    <div className={styles.formGroup}>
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
                    <div className={styles.formGroup}>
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
                        <div className={styles.formGroup}>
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
                    <button type="submit" className={styles.submitBtn}>
                        {type === 'signin' ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <div className={styles.authSwitch}>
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

export default AuthModal;