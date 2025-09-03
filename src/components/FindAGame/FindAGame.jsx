import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import '../Dashboard/Dashboard.css';
import ConfirmationModal from '../ConfirmationModal/ConfirmationModal'; // Import the new modal

// --- ICONS ---
const icons = {
  Search: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" x2="16.65" y1="21" y2="16.65" /></svg>,
  Calendar: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>,
  Users: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
};

// --- REUSABLE EVENT CARD COMPONENT ---
const EventCard = ({ event, onJoin, user }) => {
  const hasJoined = event.playersJoined?.includes(user?.uid);
  const isCreator = event.createdBy === user?.uid;
  
  return (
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
            <span>{new Date(event.dateTime).toLocaleDateString()} at {new Date(event.dateTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
          </div>
          <div className="event-detail-item">
            <icons.Users className="event-icon" />
            <span>{event.playersNeeded} more players needed</span>
          </div>
        </div>
        <div className="event-card-footer">
          <button 
            className="join-game-btn" 
            onClick={() => onJoin(event)}
            disabled={hasJoined || isCreator}
          >
            {isCreator ? "Your Event" : hasJoined ? "Joined" : "Join Game"}
          </button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN FIND A GAME COMPONENT ---
const FindAGame = () => {
  const { allEvents, user, db } = useOutletContext();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleJoinClick = (event) => {
    if (!user) {
      alert("Please log in to join a game.");
      return;
    }
    setSelectedEvent(event);
    setShowConfirmModal(true);
  };

  const handleConfirmJoin = async () => {
    if (!user || !selectedEvent) {
      alert("An error occurred. Please try again.");
      setShowConfirmModal(false);
      return;
    }

    const eventRef = doc(db, "events", selectedEvent.id);

    try {
      await updateDoc(eventRef, {
        playersJoined: arrayUnion(user.uid)
      });
      console.log(`Successfully joined event: ${selectedEvent.id}`);
    } catch (error) {
      console.error("Error joining game: ", error);
      alert("There was an error trying to join the game. Please try again.");
    } finally {
      setShowConfirmModal(false);
      setSelectedEvent(null);
    }
  };

  const handleCancelJoin = () => {
    setShowConfirmModal(false);
    setSelectedEvent(null);
  };

  return (
    <>
      {showConfirmModal && (
        <ConfirmationModal 
          message="Do you want to join this game?"
          onConfirm={handleConfirmJoin}
          onCancel={handleCancelJoin}
        />
      )}
      <div className="main-content">
        <div className="content-wrapper">
          <div className="welcome-banner">
            <h1>Find Your Next Game</h1>
            <p>Search and filter through all available games to find the perfect match.</p>
          </div>
          <div className="filter-bar">
            {/* Filter inputs remain the same */}
             <div className="filter-inputs">
                <div className="input-group">
                <label htmlFor="sport">Sport</label>
                <select id="sport" name="sport">
                    <option>All Sports</option>
                    <option>Basketball</option>
                    <option>Soccer</option>
                    <option>Tennis</option>
                    <option>Volleyball</option>
                    <option>Cricket</option>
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
                    <option>Intermediate</option>
                    <option>Advanced</option>
                </select>
                </div>
            </div>
            <button type="button" className="search-button">
                <icons.Search className="search-icon" />
                Search
            </button>
          </div>
          <div className="events-section">
            <h2 className="section-title">Available Games</h2>
            {allEvents && allEvents.length > 0 ? (
              <div className="events-grid">
                {allEvents.map(event => (
                  <EventCard 
                    key={event.id} 
                    event={event} 
                    onJoin={handleJoinClick}
                    user={user}
                  />
                ))}
              </div>
            ) : (
              <p>No games near you at this moment.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default FindAGame;
