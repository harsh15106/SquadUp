import React, { useState } from 'react';
import './Dashboard.css'; // Import the CSS file

// SVG Icons as components
const icons = {
  Menu: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>,
  X: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>,
  Plus: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" /></svg>,
  Search: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" x2="16.65" y1="21" y2="16.65" /></svg>,
  Calendar: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>,
  Users: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  ChevronDown: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>,
  LogOut: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y2="12" x2="9" y1="12"/></svg>
};

const mockEvents = [
  { id: 1, sport: 'Basketball', location: 'City Park Courts', date: 'Aug 15, 2025', time: '6:00 PM', playersNeeded: 3, skillLevel: 'Intermediate' },
  { id: 2, sport: 'Soccer', location: 'Greenfield Sports Complex', date: 'Aug 16, 2025', time: '7:00 PM', playersNeeded: 5, skillLevel: 'Beginner' },
  { id: 3, sport: 'Tennis', location: 'Riverside Tennis Club', date: 'Aug 17, 2025', time: '10:00 AM', playersNeeded: 1, skillLevel: 'Advanced' },
];

const EventCard = ({ event }) => (
  <div className="event-card">
    <div className="event-card-content">
      <div className="event-card-header">
        <div>
          <div className="event-sport">{event.sport}</div>
          <p className="event-location">{event.location}</p>
        </div>
        <span className="event-skill-level">{event.skillLevel}</span>
      </div>
      <div className="event-details">
        <div className="event-detail-item">
          <icons.Calendar className="event-icon" />
          <span>{event.date} at {event.time}</span>
        </div>
        <div className="event-detail-item">
          <icons.Users className="event-icon" />
          <span>{event.playersNeeded} more players needed</span>
        </div>
      </div>
      <div className="event-card-footer">
        <button className="join-game-btn">Join Game</button>
      </div>
    </div>
  </div>
);

const Header = ({ onMenuClick }) => {
    const [isProfileOpen, setProfileOpen] = useState(false);
    return (
        <header className="header">
            <div className="header-container">
                <div className="header-content">
                    <a href="#" className="logo">SquadUp</a>
                    <nav className="desktop-nav">
                        <a href="#">Find a Game</a>
                        <a href="#">My Events</a>
                        <a href="#">Profile</a>
                    </nav>
                    <div className="profile-section">
                        <button onClick={() => setProfileOpen(!isProfileOpen)} className="profile-button">
                            <img className="profile-avatar" src="https://placehold.co/100x100/E2E8F0/4A5568?text=U" alt="User" />
                            <icons.ChevronDown className="profile-chevron" />
                        </button>
                        {isProfileOpen && (
                            <div className="profile-dropdown">
                                <a href="#">Your Profile</a>
                                <a href="#">Settings</a>
                                <div className="dropdown-divider"></div>
                                <a href="#" className="logout-link">
                                    <icons.LogOut className="logout-icon" />
                                    Logout
                                </a>
                            </div>
                        )}
                    </div>
                    <div className="mobile-menu-button-container">
                        <button onClick={onMenuClick}><icons.Menu /></button>
                    </div>
                </div>
            </div>
        </header>
    );
};

const MobileMenu = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="mobile-menu-overlay" onClick={onClose}>
            <div className="mobile-menu" onClick={e => e.stopPropagation()}>
                <div className="mobile-menu-header">
                    <h2>Menu</h2>
                    <button onClick={onClose}><icons.X /></button>
                </div>
                <nav className="mobile-nav">
                    <a href="#">Find a Game</a>
                    <a href="#">My Events</a>
                    <a href="#">Profile</a>
                    <div className="mobile-divider"></div>
                    <a href="#" className="mobile-logout-link">
                        <icons.LogOut className="logout-icon" />
                        Logout
                    </a>
                </nav>
            </div>
        </div>
    );
};

const Dashboard = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [events, setEvents] = useState(mockEvents);

  return (
    <div className="dashboard-container">
      {/* <Header onMenuClick={() => setMobileMenuOpen(true)} /> */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <main className="main-content">
        <div className="content-wrapper">
          <div className="welcome-banner">
            <h1>Welcome back, Alex!</h1>
            <p>Ready to find your next game? Let's get you in on the action.</p>
          </div>
          <div className="filter-bar">
            <div className="filter-inputs">
              <div className="input-group">
                <label htmlFor="sport">Sport</label>
                <select id="sport" name="sport">
                  <option>All Sports</option>
                  <option>Basketball</option>
                  <option>Soccer</option>
                </select>
              </div>
              <div className="input-group">
                <label htmlFor="location">Location / City</label>
                <input type="text" name="location" id="location" placeholder="e.g., Downtown" />
              </div>
              <div className="input-group">
                <label htmlFor="skill">Skill Level</label>
                <select id="skill" name="skill">
                  <option>All Levels</option>
                  <option>Beginner</option>
                </select>
              </div>
            </div>
            <button type="button" className="search-button">
              <icons.Search className="search-icon" />
              Search
            </button>
          </div>
          <div className="events-section">
            <h2 className="section-title">Games Happening Near You</h2>
            <div className="events-grid">
              {events.map(event => <EventCard key={event.id} event={event} />)}
            </div>
          </div>
        </div>
      </main>
      <div className="fab-container">
        <button className="fab">
          <icons.Plus />
        </button>
      </div>
    </div>
  );
}

export default Dashboard;