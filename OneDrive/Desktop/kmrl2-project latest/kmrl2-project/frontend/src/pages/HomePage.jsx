import React, { useState, useEffect, useRef } from 'react';
import '../styles/HomePage.css';
import VideoBackground from '../components/VideoBackground';

function HomePage({ onNavigate }) {
    const [metroLines, setMetroLines] = useState([]);
    const [fromStation, setFromStation] = useState('');
    const [toStation, setToStation] = useState('');
    const [allStations, setAllStations] = useState([]);
    const [fromSuggestions, setFromSuggestions] = useState([]);
    const [toSuggestions, setToSuggestions] = useState([]);
    const [showFromDropdown, setShowFromDropdown] = useState(false);
    const [showToDropdown, setShowToDropdown] = useState(false);
    const [searchResults, setSearchResults] = useState([]);
    const [fareDistance, setFareDistance] = useState('');
    const [calculatedFare, setCalculatedFare] = useState(null);
    const [loading, setLoading] = useState(false);
    const [ticketType, setTicketType] = useState('single');
    const [selectedService, setSelectedService] = useState('all');
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedTrain, setSelectedTrain] = useState(null);
    const [liveTrains, setLiveTrains] = useState([]);
    const fromDropdownRef = useRef(null);
    const toDropdownRef = useRef(null);

    useEffect(() => {
        fetchStations();
        fetchLiveTrains();
        const iv = setInterval(() => fetchLiveTrains(), 15000);
        return () => clearInterval(iv);
    }, []);

    const fetchLiveTrains = async () => {
        try {
            const resp = await fetch('/api/metro/trains/live');
            if (!resp.ok) return;
            const data = await resp.json();
            setLiveTrains(data);
        } catch (err) {
            console.error('Error fetching live trains', err);
        }
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (fromDropdownRef.current && !fromDropdownRef.current.contains(event.target)) {
                setShowFromDropdown(false);
            }
            if (toDropdownRef.current && !toDropdownRef.current.contains(event.target)) {
                setShowToDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchStations = async () => {
        try {
            const response = await fetch('/api/fare/stations');
            if (response.ok) {
                const data = await response.json();
                setAllStations(data);
            }
        } catch (error) {
            console.error('Error fetching stations:', error);
        }
    };

    const handleFromStationChange = (e) => {
        const value = e.target.value;
        setFromStation(value);

        if (value.trim() === '') {
            setFromSuggestions([]);
        } else {
            const filtered = allStations.filter(station =>
                station.name.toLowerCase().includes(value.toLowerCase()) ||
                station.code.toLowerCase().includes(value.toLowerCase())
            );
            setFromSuggestions(filtered);
        }
        setShowFromDropdown(true);
    };

    const handleToStationChange = (e) => {
        const value = e.target.value;
        setToStation(value);

        if (value.trim() === '') {
            setToSuggestions([]);
        } else {
            const filtered = allStations.filter(station =>
                station.name.toLowerCase().includes(value.toLowerCase()) ||
                station.code.toLowerCase().includes(value.toLowerCase())
            );
            setToSuggestions(filtered);
        }
        setShowToDropdown(true);
    };

    const selectFromStation = (station) => {
        setFromStation(station.name);
        setFromSuggestions([]);
        setShowFromDropdown(false);
    };

    const selectToStation = (station) => {
        setToStation(station.name);
        setToSuggestions([]);
        setShowToDropdown(false);
    };

    const handleSearchRoute = async (e) => {
        e.preventDefault();
        if (!fromStation || !toStation) return;

        setLoading(true);
        try {
            const response = await fetch('/api/lines/search-route', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fromStation, toStation })
            });
            
            if (response.ok) {
                const data = await response.json();
                setSearchResults(data.results || []);
            }
        } catch (error) {
            console.error('Error searching route:', error);
        }
        setLoading(false);
    };

    const calculateFare = () => {
        if (!fareDistance) return;
        const distance = parseFloat(fareDistance);
        const baseFare = 10;
        const perKmFare = 2;
        const fare = baseFare + (distance * perKmFare);
        setCalculatedFare(fare.toFixed(2));
    };

    const handleBookTicket = (train) => {
        setSelectedTrain(train);
        setShowBookingModal(true);
    };

    const closeBookingModal = () => {
        setShowBookingModal(false);
        setSelectedTrain(null);
    };

    const submitBooking = () => {
        alert(`Ticket booked successfully! Type: ${ticketType}, Service: ${selectedService}`);
        closeBookingModal();
    };

    return (
        <div className="home-page page-content-above-video">
            {/* video removed per request to avoid UI hiding issues */}
            {/* Header with Sign In and Sign Up */}
            <div className="home-header">
                <div className="logo-section">
                    <h1>KMRL</h1>
                    <p>Kochi Metro Rail Limited</p>
                </div>
                <div className="auth-buttons">
                    <button className="btn-signin" onClick={() => onNavigate('signin')}>
                        Sign In
                    </button>
                    <button className="btn-signup" onClick={() => onNavigate('signup')}>
                        Sign Up
                    </button>
                </div>
            </div>

            {/* Main Welcome Section with Image */}
            <div className="welcome-section">
                <div className="welcome-content">
                    <div className="metro-image">
                        <svg width="100%" height="100%" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                            {/* Metro Train */}
                            <rect x="50" y="100" width="300" height="80" fill="#0066b3" rx="10"/>
                            <circle cx="80" cy="180" r="15" fill="#333"/>
                            <circle cx="320" cy="180" r="15" fill="#333"/>
                            <rect x="60" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="95" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="130" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="165" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="200" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="235" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="270" y="110" width="25" height="20" fill="#fff"/>
                            <rect x="305" y="110" width="25" height="20" fill="#fff"/>
                            
                            {/* Tracks */}
                            <line x1="30" y1="195" x2="370" y2="195" stroke="#666" strokeWidth="2"/>
                            <line x1="30" y1="205" x2="370" y2="205" stroke="#666" strokeWidth="2"/>
                            <circle cx="45" cy="200" r="2" fill="#666"/>
                            <circle cx="65" cy="200" r="2" fill="#666"/>
                            <circle cx="85" cy="200" r="2" fill="#666"/>
                            <circle cx="105" cy="200" r="2" fill="#666"/>
                            <circle cx="125" cy="200" r="2" fill="#666"/>
                            <circle cx="145" cy="200" r="2" fill="#666"/>
                            <circle cx="165" cy="200" r="2" fill="#666"/>
                            <circle cx="185" cy="200" r="2" fill="#666"/>
                            <circle cx="205" cy="200" r="2" fill="#666"/>
                            <circle cx="225" cy="200" r="2" fill="#666"/>
                            <circle cx="245" cy="200" r="2" fill="#666"/>
                            <circle cx="265" cy="200" r="2" fill="#666"/>
                            <circle cx="285" cy="200" r="2" fill="#666"/>
                            <circle cx="305" cy="200" r="2" fill="#666"/>
                            <circle cx="325" cy="200" r="2" fill="#666"/>
                            <circle cx="345" cy="200" r="2" fill="#666"/>
                            <circle cx="365" cy="200" r="2" fill="#666"/>
                            
                            {/* Station building */}
                            <rect x="20" y="40" width="60" height="50" fill="#999" rx="5"/>
                            <rect x="30" y="50" width="15" height="15" fill="#87CEEB"/>
                            <rect x="50" y="50" width="15" height="15" fill="#87CEEB"/>
                            <polygon points="20,40 50,20 80,40" fill="#cc6600"/>
                        </svg>
                    </div>
                    <div style={{marginLeft: '20px'}}>
                        <h4>Live Trains</h4>
                        {liveTrains && liveTrains.length > 0 ? (
                            <ul style={{listStyle: 'none', paddingLeft: 0}}>
                                {liveTrains.slice(0,5).map((t, idx) => (
                                    <li key={t.trainId || idx} style={{marginBottom: '6px'}}>
                                        <strong>{t.name}</strong> — {t.currentStation || 'N/A'} {t.delayedByMinutes ? `(Delay ${t.delayedByMinutes}m)` : ''}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div>No live data</div>
                        )}
                    </div>
                    
                    <div className="welcome-text">
                        <h2>Welcome to KMRL</h2>
                        <p className="subtitle">Kochi Metro Rail Limited</p>
                        <p className="description">
                            Your smart metro travel companion for finding the best routes and calculating accurate fares.
                            Sign in or create an account to get started.
                        </p>
                        <div className="features">
                            <div className="feature-item">
                                <span className="feature-icon">🚇</span>
                                <p>Find Metro Routes</p>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">💰</span>
                                <p>Calculate Fares</p>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">⏱️</span>
                                <p>Real-time Info</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Find Metro Section */}
            <section className="find-metro-section">
                <div className="section-container">
                    <h2>🚇 Find Your Metro Route</h2>
                    <p className="section-subtitle">Search and explore metro routes in Kochi</p>
                    
                    {/* Scrollable Station List */}
                    {allStations.length > 0 && (
                        <div className="stations-list-section">
                            <h3>Available Stations</h3>
                            <div className="scrollable-stations">
                                {allStations.map((station, idx) => (
                                    <div key={idx} className="station-card" onClick={() => setFromStation(station.name)}>
                                        <div className="station-card-header">
                                            <strong>{station.name}</strong>
                                            <span className="station-code">{station.code}</span>
                                        </div>
                                        <small className="station-location">{station.location || 'Kochi'}</small>
                                        <small className="station-area">{station.area || 'Kerala'}</small>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <form onSubmit={handleSearchRoute} className="home-search-form">
                        <div className="search-inputs">
                            <div className="input-group" ref={fromDropdownRef}>
                                <label>From Station</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        value={fromStation}
                                        onChange={handleFromStationChange}
                                        onFocus={() => setShowFromDropdown(true)}
                                        placeholder="Search or select station..."
                                        autoComplete="off"
                                    />
                                    {showFromDropdown && fromSuggestions.length > 0 && (
                                        <div className="dropdown-list">
                                            {fromSuggestions.map((station, idx) => (
                                                <div
                                                    key={idx}
                                                    className="dropdown-item"
                                                    onClick={(e) => { e.stopPropagation(); selectFromStation(station); }}
                                                >
                                                    <div className="station-info">
                                                        <strong>{station.name}</strong>
                                                        <span className="station-code">{station.code}</span>
                                                    </div>
                                                    <small>{station.location || 'Kochi'} - {station.area || 'Kerala'}</small>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="input-group" ref={toDropdownRef}>
                                <label>To Station</label>
                                <div className="input-wrapper">
                                    <input
                                        type="text"
                                        value={toStation}
                                        onChange={handleToStationChange}
                                        onFocus={() => setShowToDropdown(true)}
                                        placeholder="Search or select station..."
                                        autoComplete="off"
                                    />
                                    {showToDropdown && toSuggestions.length > 0 && (
                                        <div className="dropdown-list">
                                            {toSuggestions.map((station, idx) => (
                                                <div
                                                    key={idx}
                                                    className="dropdown-item"
                                                    onClick={(e) => { e.stopPropagation(); selectToStation(station); }}
                                                >
                                                    <div className="station-info">
                                                        <strong>{station.name}</strong>
                                                        <span className="station-code">{station.code}</span>
                                                    </div>
                                                    <small>{station.location || 'Kochi'} - {station.area || 'Kerala'}</small>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="btn-search-home" disabled={loading}>
                            {loading ? 'Searching...' : '🔍 Search Routes'}
                        </button>
                    </form>

                    {searchResults.length > 0 && (
                        <div className="search-results-home">
                            <h3 style={{ gridColumn: '1 / -1' }}>Available Routes</h3>
                            {searchResults.map((route, idx) => (
                                <div key={idx} className="route-card-home">
                                    <div className="route-header-home">
                                        <h4>{route.lineName}</h4>
                                        <span className="stops-badge">{route.numberOfStops || 5} stops</span>
                                    </div>
                                    <p><strong>⏱️ Duration:</strong> {route.estimatedTime || 30} min</p>
                                    <p><strong>💰 Fare:</strong> ₹{route.fare || 20}</p>
                                    <button 
                                        type="button" 
                                        className="btn-book-route"
                                        onClick={() => handleBookTicket(route)}
                                    >
                                        📱 Book Ticket
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Fare Calculator Section */}
            <section className="fare-calculator-section">
                <div className="section-container">
                    <h2>💰 Fare Calculator</h2>
                    <p className="section-subtitle">Calculate metro fares instantly</p>
                    
                    <div className="fare-card">
                        <div className="fare-input-group">
                            <label>Distance (km)</label>
                            <input
                                type="number"
                                value={fareDistance}
                                onChange={(e) => setFareDistance(e.target.value)}
                                placeholder="Enter distance in kilometers"
                                step="0.1"
                                min="0"
                            />
                            <button type="button" onClick={calculateFare} className="btn-calculate">
                                Calculate Fare
                            </button>
                        </div>

                        {calculatedFare && (
                            <div className="fare-result">
                                <div className="fare-display">
                                    <span className="fare-label">Estimated Fare</span>
                                    <span className="fare-amount">₹{calculatedFare}</span>
                                </div>
                                <p className="fare-note">* Base fare: ₹10 + ₹2 per km</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Real-time Info Section */}
            <section className="realtime-info-section">
                <div className="section-container">
                    <h2>⏱️ Real-time Metro Information</h2>
                    <p className="section-subtitle">Stay updated with metro operations</p>
                    
                    <div className="info-grid">
                        <div className="info-card">
                            <div className="info-icon">🚇</div>
                            <h3>Operating Hours</h3>
                            <p><strong>Monday to Sunday:</strong></p>
                            <p>6:00 AM - 10:00 PM</p>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">🎫</div>
                            <h3>Ticket Types</h3>
                            <p><strong>Available:</strong></p>
                            <p>Single Journey, Pass Cards, Smart Cards</p>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">🛂</div>
                            <h3>Station Services</h3>
                            <p><strong>Available:</strong></p>
                            <p>ATM, Food Stalls, Lost & Found, WiFi</p>
                        </div>

                        <div className="info-card">
                            <div className="info-icon">📱</div>
                            <h3>Live Updates</h3>
                            <p><strong>Stay Connected:</strong></p>
                            <p>Sign in for real-time alerts</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Booking Modal */}
            {showBookingModal && selectedTrain && (
                <div className="modal-overlay" onClick={closeBookingModal}>
                    <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Book Your Ticket</h2>
                            <button className="btn-close" onClick={closeBookingModal}>✕</button>
                        </div>

                        <div className="modal-content">
                            <div className="booking-summary">
                                <h3>Journey Details</h3>
                                <p><strong>Route:</strong> {selectedTrain.lineName}</p>
                                <p><strong>Estimated Duration:</strong> {selectedTrain.estimatedTime || 30} minutes</p>
                                <p><strong>Fare:</strong> ₹{selectedTrain.fare || 20}</p>
                            </div>

                            <div className="booking-form">
                                <div className="form-group">
                                    <label>Ticket Type *</label>
                                    <select value={ticketType} onChange={(e) => setTicketType(e.target.value)}>
                                        <option value="single">🎫 Single Journey Ticket</option>
                                        <option value="day-pass">📅 Day Pass (Unlimited Journeys)</option>
                                        <option value="weekly-pass">📆 Weekly Pass</option>
                                        <option value="monthly-pass">📊 Monthly Pass</option>
                                        <option value="smart-card">💳 Smart Card (Rechargeable)</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Station Services *</label>
                                    <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
                                        <option value="all">✓ All Services Available</option>
                                        <option value="atm">🏧 ATM Available</option>
                                        <option value="food">🍔 Food Stalls Available</option>
                                        <option value="wifi">📶 WiFi Available</option>
                                        <option value="lostandfound">📦 Lost & Found</option>
                                        <option value="helpdesk">🆘 Help Desk</option>
                                    </select>
                                </div>

                                <div className="price-breakdown">
                                    <h4>Price Breakdown</h4>
                                    <div className="price-row">
                                        <span>Base Fare:</span>
                                        <span>₹{selectedTrain.fare || 20}</span>
                                    </div>
                                    {ticketType === 'day-pass' && (
                                        <div className="price-row">
                                            <span>Day Pass Surcharge:</span>
                                            <span>₹50</span>
                                        </div>
                                    )}
                                    {ticketType === 'smart-card' && (
                                        <div className="price-row">
                                            <span>Smart Card (Initial):</span>
                                            <span>₹100</span>
                                        </div>
                                    )}
                                    <div className="price-row total">
                                        <span>Total Amount:</span>
                                        <span className="total-price">
                                            ₹{ticketType === 'day-pass' ? (selectedTrain.fare || 20) + 50 : ticketType === 'smart-card' ? 100 : selectedTrain.fare || 20}
                                        </span>
                                    </div>
                                </div>

                                <div className="terms-checkbox">
                                    <input type="checkbox" id="terms" defaultChecked />
                                    <label htmlFor="terms">I agree to the terms and conditions</label>
                                </div>

                                <div className="modal-buttons">
                                    <button className="btn-cancel" onClick={closeBookingModal}>Cancel</button>
                                    <button className="btn-submit" onClick={submitBooking}>✓ Confirm Booking</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="home-footer">
                <p>&copy; 2024 Kochi Metro Rail Limited. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default HomePage;
