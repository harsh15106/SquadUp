import React, { useState, useEffect } from 'react';
import './EditEvent.css'; // Dedicated CSS for the modal

// --- ICONS ---
const icons = {
  X: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>,
};

const EditEvent = ({ event, onClose, onSave }) => {
  // Initialize form state with the event data passed in props
  const [formData, setFormData] = useState(event);

  // Update form data when the input values change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would save this data to Firestore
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
          <h2>Edit Event</h2>
          <button onClick={onClose} className="close-btn"><icons.X /></button>
        </div>
        <form onSubmit={handleSubmit} className="edit-form">
          <div className="form-group">
            <label htmlFor="sport">Sport</label>
            <input type="text" id="sport" name="sport" value={formData.sport} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} required />
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input type="text" id="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input type="text" id="time" name="time" value={formData.time} onChange={handleChange} required />
            </div>
          </div>
           <div className="form-group">
              <label htmlFor="skillLevel">Skill Level</label>
              <select id="skillLevel" name="skillLevel" value={formData.skillLevel} onChange={handleChange}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>All Levels</option>
              </select>
            </div>
          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="save-btn">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEvent;
