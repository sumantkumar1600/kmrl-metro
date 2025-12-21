import React, { useState } from 'react';
import '../styles/SignUp.css';
import VideoBackground from '../components/VideoBackground';

function SignUp({ onNavigate }) {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        username: '',
        role: 'customer', // 'customer', 'station_master', 'officer'
        designation: '',
        stationAssigned: '',
        savePassword: false
    });

    const [errors, setErrors] = useState({});
    const [passwordStrength, setPasswordStrength] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        const isLongEnough = password.length >= 8;

        return hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar && isLongEnough;
    };

    const getPasswordStrength = (password) => {
        if (password.length < 8) return 'Weak';
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
        
        const strength = [hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar].filter(Boolean).length;
        
        if (strength <= 1) return 'Weak';
        if (strength <= 2) return 'Fair';
        if (strength <= 3) return 'Good';
        return 'Strong';
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (name === 'password') {
            setPasswordStrength(getPasswordStrength(value));
        }

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (!validatePassword(formData.password)) {
            newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, number, and special character';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.username.trim()) {
            newErrors.username = 'Username is required';
        } else if (formData.username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    fullName: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                    confirmPassword: formData.confirmPassword,
                    username: formData.username,
                    userType: formData.role,
                    designation: formData.role !== 'customer' ? formData.designation : null,
                    stationAssigned: formData.role !== 'customer' ? formData.stationAssigned : null
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Account created successfully! Please sign in.');
                localStorage.setItem('kmrl_token', data.token);
                localStorage.setItem('kmrl_user', JSON.stringify(data.user));
                onNavigate('signin');
            } else {
                const errorMessage = data.message || data.errors?.[0]?.msg || 'Sign up failed';
                setErrors({ submit: errorMessage });
            }
        } catch (error) {
            console.error('Sign up error:', error);
            setErrors({ submit: 'An error occurred. Please try again.' });
        }
    };

    return (
        <div className="signup-container page-content-above-video">
            {/* video removed per request */}
            <div className="signup-box">
                <div className="signup-header">
                    <h1>Create Account</h1>
                    <p>Join KMRL Metro</p>
                </div>

                <form onSubmit={handleSubmit} className="signup-form">
                    {errors.submit && <div className="error-message">{errors.submit}</div>}

                    <div className="form-group">
                        <label htmlFor="fullName">Full Name (As per Aadhaar) *</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleInputChange}
                            placeholder="Enter your full name"
                            className={errors.fullName ? 'input-error' : ''}
                        />
                        {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email ID *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your email"
                            className={errors.email ? 'input-error' : ''}
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="username">Username *</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleInputChange}
                            placeholder="Choose a username"
                            className={errors.username ? 'input-error' : ''}
                        />
                        {errors.username && <span className="error-text">{errors.username}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="role">User Type *</label>
                        <select
                            id="role"
                            name="role"
                            value={formData.role}
                            onChange={handleInputChange}
                            className="form-select"
                        >
                            <option value="customer">👤 Customer / Passenger</option>
                            <option value="station_master">🚇 Station Master</option>
                            <option value="officer">👮 KMRL Officer</option>
                        </select>
                    </div>

                    {formData.role !== 'customer' && (
                        <>
                            <div className="form-group">
                                <label htmlFor="designation">Designation *</label>
                                <input
                                    type="text"
                                    id="designation"
                                    name="designation"
                                    value={formData.designation}
                                    onChange={handleInputChange}
                                    placeholder="Enter your designation"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="stationAssigned">Assigned Station/Area *</label>
                                <input
                                    type="text"
                                    id="stationAssigned"
                                    name="stationAssigned"
                                    value={formData.stationAssigned}
                                    onChange={handleInputChange}
                                    placeholder="Enter assigned station or area"
                                />
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label htmlFor="password">Password *</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                placeholder="Enter password"
                                className={errors.password ? 'input-error' : ''}
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                        {formData.password && (
                            <div className={`strength-indicator strength-${passwordStrength.toLowerCase()}`}>
                                Strength: <strong>{passwordStrength}</strong>
                            </div>
                        )}
                        <div className="password-requirements">
                            <p>Password must contain:</p>
                            <ul>
                                <li className={/[A-Z]/.test(formData.password) ? 'valid' : ''}>
                                    ✓ Uppercase letter
                                </li>
                                <li className={/[a-z]/.test(formData.password) ? 'valid' : ''}>
                                    ✓ Lowercase letter
                                </li>
                                <li className={/[0-9]/.test(formData.password) ? 'valid' : ''}>
                                    ✓ Number
                                </li>
                                <li className={/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(formData.password) ? 'valid' : ''}>
                                    ✓ Special character
                                </li>
                                <li className={formData.password.length >= 8 ? 'valid' : ''}>
                                    ✓ At least 8 characters
                                </li>
                            </ul>
                        </div>
                        {errors.password && <span className="error-text">{errors.password}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password *</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Confirm password"
                                className={errors.confirmPassword ? 'input-error' : ''}
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? '👁️' : '👁️‍🗨️'}
                            </button>
                        </div>
                        {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                    </div>

                    <div className="form-group checkbox">
                        <input
                            type="checkbox"
                            id="savePassword"
                            name="savePassword"
                            checked={formData.savePassword}
                            onChange={handleInputChange}
                        />
                        <label htmlFor="savePassword">Save password securely</label>
                    </div>

                    <button type="submit" className="btn-create-account">
                        Create Account
                    </button>

                    <p className="signin-link">
                        Already have an account? <a href="#" onClick={() => onNavigate('signin')}>Sign In</a>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default SignUp;
