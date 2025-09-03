import React, { useState, useEffect } from 'react';
import './EditProfile.css'; // Dedicated CSS for the modal

// --- ICONS (Defined locally) ---
const icons = {
  X: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>,
  Trash: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
};

const EditProfile = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    bio: user?.bio || '',
    city: user?.city || '',
    skillLevels: user?.skillLevels || {},
  });

  const [newSport, setNewSport] = useState('');
  const [newSkill, setNewSkill] = useState('Beginner');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  const handleAddSport = (e) => {
    e.preventDefault();
    if (!newSport.trim()) return;

    setFormData(prevData => ({
      ...prevData,
      skillLevels: {
        ...prevData.skillLevels,
        [newSport]: newSkill
      }
    }));
    setNewSport('');
    setNewSkill('Beginner');
  };
  
  const handleDeleteSport = (sportToDelete) => {
      const { [sportToDelete]: _, ...remainingSkills } = formData.skillLevels;
      setFormData(prevData => ({
          ...prevData,
          skillLevels: remainingSkills
      }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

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
          <h2>Edit Your Profile</h2>
          <button onClick={onClose} className="close-btn"><icons.X /></button>
        </div>
        <form onSubmit={handleSubmit} className="edit-form">
          <div className="form-group">
            <label htmlFor="displayName">Display Name</label>
            <input type="text" id="displayName" name="displayName" value={formData.displayName} onChange={handleChange} required />
          </div>
           <div className="form-group">
            <label htmlFor="city">City</label>
            <input type="text" id="city" name="city" value={formData.city} onChange={handleChange} placeholder="e.g., Surat" />
          </div>
          <div className="form-group">
            <label htmlFor="bio">About Me</label>
            <textarea id="bio" name="bio" value={formData.bio} onChange={handleChange} rows="4"></textarea>
          </div>
          
          <div className="sports-management-section">
            <h3 className="section-title">Your Sports</h3>
            <div className="modal-sports-list">
                {Object.keys(formData.skillLevels).length > 0 ? (
                    Object.entries(formData.skillLevels).map(([sport, level]) => (
                        <div className="modal-sport-item" key={sport}>
                            <span>{sport} - <span className="modal-skill-level">{level}</span></span>
                            <button type="button" className="modal-delete-btn" onClick={() => handleDeleteSport(sport)}>
                                <icons.Trash />
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="no-sports-modal">No sports added yet.</p>
                )}
            </div>
            <div className="add-sport-inputs">
                <input 
                  type="text" 
                  placeholder="Sport Name" 
                  value={newSport}
                  onChange={(e) => setNewSport(e.target.value)}
                />
                <select 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
                <button type="button" className="add-sport-btn-modal" onClick={handleAddSport}>Add</button>
            </div>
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

export default EditProfile;
