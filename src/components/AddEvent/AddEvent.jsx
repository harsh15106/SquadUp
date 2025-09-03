import React, { useState, useEffect } from 'react';
import './AddEvent.css'; // Dedicated CSS for the modal

// --- ICONS ---
const icons = {
  X: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>,
};

const AddEvent = ({ onClose, onSave }) => {
  // Initialize form with empty or default values
  const [formData, setFormData] = useState({
    sport: '',
    location: '',
    date: '',
    time: '',
    skillLevel: 'Intermediate', // Default value
    playersNeeded: 1, // Added playersNeeded to the form state
  });

  // Update form data when the input values change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData); 
    onClose(); // Close the modal after saving
  };

  // Effect to handle closing the modal with the Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Create a New Event</h2>
          <button onClick={onClose} className="close-btn"><icons.X /></button>
        </div>
        <form onSubmit={handleSubmit} className="add-form">
          <div className="form-group">
            <label htmlFor="sport">Sport</label>
            <input type="text" id="sport" name="sport" value={formData.sport} onChange={handleChange} placeholder="e.g., Basketball" required />
          </div>
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g., City Park Courts" required />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required />
            </div>
          </div>
           <div className="form-grid">
             <div className="form-group">
                <label htmlFor="skillLevel">Skill Level</label>
                <select id="skillLevel" name="skillLevel" value={formData.skillLevel} onChange={handleChange}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>All Levels</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="playersNeeded">Players Needed</label>
                <input type="number" id="playersNeeded" name="playersNeeded" value={formData.playersNeeded} onChange={handleChange} min="1" required />
              </div>
           </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="create-btn">Create Event</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEvent;
