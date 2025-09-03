import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

// --- ICONS (Defined locally for the landing page) ---
const icons = {
  Search: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line></svg>,
  Users: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  Calendar: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
};

const LandingPage = () => {
  return (
    <div className="landing-container">
      <header className="landing-header">
        <div className="landing-nav">
          <h1 className="landing-logo">SquadUp</h1>
          <div>
            <Link to="/login" className="nav-link">Sign In</Link>
            <Link to="/register" className="nav-btn">Sign Up</Link>
          </div>
        </div>
      </header>
      
      <main>
        <section className="hero-section">
          <div className="hero-content">
            <h2 className="hero-title">Never Play Alone Again</h2>
            <p className="hero-subtitle">
              Find local sports games, connect with players in your area, and build your squad. Your next game is just a click away.
            </p>
            <div className="hero-actions">
              <Link to="/app" className="hero-btn-primary">Find a Game</Link>
              <Link to="/register" className="hero-btn-secondary">Create an Account</Link>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="section-container">
            <div className="section-header">
              <span className="section-tag">Features</span>
              <h3 className="section-title">Everything you need to get in the game</h3>
              <p className="section-subtitle">SquadUp is packed with features to help you connect with the local sports community.</p>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon"><icons.Search /></div>
                <h4 className="feature-title">Discover Games</h4>
                <p className="feature-text">Easily search and filter for games by sport, location, and skill level.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><icons.Users /></div>
                <h4 className="feature-title">Connect with Players</h4>
                <p className="feature-text">Join events, meet new people, and build your network of sports buddies.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><icons.Calendar /></div>
                <h4 className="feature-title">Organize Your Own</h4>
                <p className="feature-text">Create your own events and invite others to join in on the fun.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="how-it-works-section">
          <div className="section-container">
             <div className="section-header">
              <span className="section-tag">How It Works</span>
              <h3 className="section-title">Get started in just a few clicks</h3>
            </div>
            <div className="steps-container">
                <div className="step">
                    <div className="step-number">1</div>
                    <h4 className="step-title">Create an Account</h4>
                    <p className="step-text">Sign up for free and set up your profile with your favorite sports and skill levels.</p>
                </div>
                 <div className="step">
                    <div className="step-number">2</div>
                    <h4 className="step-title">Find a Game</h4>
                    <p className="step-text">Browse the list of available games in your area or create your own event.</p>
                </div>
                 <div className="step">
                    <div className="step-number">3</div>
                    <h4 className="step-title">Squad Up!</h4>
                    <p className="step-text">Join a game, connect with your new squad, and get ready to play.</p>
                </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <p>&copy; {new Date().getFullYear()} SquadUp. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
