import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { doc, updateDoc, arrayRemove, deleteDoc } from 'firebase/firestore'; // Import necessary Firestore functions
import './MyEvents.css';
import '../Dashboard/Dashboard.css';
import EditEvent from '../EditEvent/EditEvent';

// --- ICONS ---
const icons = {
  Calendar: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>,
  Users: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
  Edit: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>,
  Trash: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>,
  LogOut: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y2="12" x2="9" y1="12"/></svg>
};

// --- REUSABLE EVENT CARD COMPONENT ---
const MyEventCard = ({ event, isOwner, onEdit, onDelete, onLeave }) => (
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
          <span>{event.playersNeeded} players needed</span>
        </div>
      </div>
      <div className="event-card-actions">
        {isOwner ? (
          <>
            <button className="edit-btn" onClick={() => onEdit(event)}><icons.Edit className="btn-icon" /> Edit</button>
            <button className="delete-btn" onClick={() => onDelete(event.id)}><icons.Trash className="btn-icon" /> Delete</button>
          </>
        ) : (
          <button className="leave-btn" onClick={() => onLeave(event.id)}><icons.LogOut className="btn-icon" /> Leave Game</button>
        )}
      </div>
    </div>
  </div>
);

// --- MAIN MY EVENTS COMPONENT ---
const MyEvents = () => {
  const { user, db, allEvents } = useOutletContext();
  const [editingEvent, setEditingEvent] = useState(null);

  const createdEvents = user ? allEvents.filter(event => event.createdBy === user.uid) : [];
  const joinedEvents = user ? allEvents.filter(event => event.playersJoined && event.playersJoined.includes(user.uid)) : [];

  const handleEdit = (event) => {
    setEditingEvent(event);
  };

  const handleCloseModal = () => {
    setEditingEvent(null);
  };

  const handleSave = async (updatedEvent) => {
    const eventRef = doc(db, "events", updatedEvent.id);
    try {
      // We only update the fields that can be changed in the form
      await updateDoc(eventRef, {
        sport: updatedEvent.sport,
        location: updatedEvent.location,
        dateTime: updatedEvent.dateTime,
        skillLevel: updatedEvent.skillLevel
      });
      console.log("Event updated successfully!");
    } catch (error) {
      console.error("Error updating event: ", error);
    }
  };

  const handleDelete = async (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await deleteDoc(doc(db, "events", eventId));
        console.log("Event deleted successfully!");
      } catch (error) {
        console.error("Error deleting event: ", error);
      }
    }
  };

  const handleLeave = async (eventId) => {
    if (!user) return;
    const eventRef = doc(db, "events", eventId);
    try {
      await updateDoc(eventRef, {
        playersJoined: arrayRemove(user.uid)
      });
      console.log("Successfully left the game!");
    } catch (error) {
      console.error("Error leaving game: ", error);
    }
  };

  if (!user) {
    return (
        <div className="main-content">
            <div className="content-wrapper">
                <p>Please log in to see your events.</p>
            </div>
        </div>
    )
  }

  return (
    <>
      {editingEvent && (
        <EditEvent 
          event={editingEvent} 
          onClose={handleCloseModal}
          onSave={handleSave}
        />
      )}
      <div className="main-content">
        <div className="content-wrapper">
          <div className="events-section">
            <h2 className="section-title">Events You've Created</h2>
            {createdEvents.length > 0 ? (
              <div className="events-grid">
                {createdEvents.map(event => (
                  <MyEventCard 
                    key={event.id} 
                    event={event} 
                    isOwner={true} 
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <p>You haven't created any events yet. Why not start one?</p>
            )}
          </div>

          <div className="events-section">
            <h2 className="section-title">Events You've Joined</h2>
            {joinedEvents.length > 0 ? (
              <div className="events-grid">
                {joinedEvents.map(event => (
                  <MyEventCard 
                    key={event.id} 
                    event={event} 
                    isOwner={false} 
                    onLeave={handleLeave}
                  />
                ))}
              </div>
            ) : (
              <p>You haven't joined any events. Go find a game!</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default MyEvents;
