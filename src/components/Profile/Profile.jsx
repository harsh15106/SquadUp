import React from 'react';
import { useOutletContext } from 'react-router-dom';
import './Profile.css';
import '../Dashboard/Dashboard.css';

// --- ICONS (Defined locally) ---
const icons = {
  Edit: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>,
  LogOut: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y2="12" x2="9" y1="12"/></svg>
};

const Profile = () => {
  const { user, handleEditProfileClick, handleSaveProfile, handleLogout } = useOutletContext();

  const handleDeleteSport = (sportToDelete) => {
      if (!user.skillLevels) return;
      const { [sportToDelete]: _, ...remainingSkills } = user.skillLevels;
      handleSaveProfile({ skillLevels: remainingSkills });
  }

  const formatDate = (dateString) => {
      if (!dateString) return 'N/A';
      const options = { year: 'numeric', month: 'long' };
      return new Date(dateString).toLocaleDateString(undefined, options);
  }

  if (!user) {
    return <div className="main-content"><p>Loading profile...</p></div>;
  }

  return (
    <div className="main-content">
      <div className="profile-container">
        <div className="profile-header">
          <img className="profile-page-avatar" src={user.photoURL || `https://placehold.co/150x150/E2E8F0/4A5568?text=${user.displayName?.charAt(0)}`} alt="User Avatar" />
          <h1 className="profile-name">{user.displayName || "User"}</h1>
          <p className="profile-email">{user.email || "No email provided"}</p>
          <button className="edit-profile-btn" onClick={handleEditProfileClick}>
            <icons.Edit className="btn-icon" />
            Edit Profile
          </button>
        </div>

        <div className="profile-details-section">
            <div className="detail-item">
                <span className="detail-label">Location</span>
                <span className="detail-value">{user.city || "Not set"}</span>
            </div>
            <div className="detail-item">
                <span className="detail-label">Member Since</span>
                <span className="detail-value">{formatDate(user.createdAt?.toDate())}</span>
            </div>
        </div>
        
        <div className="profile-bio-section">
            <h2 className="profile-section-title">About Me</h2>
            <p className="profile-bio">{user.bio || "This user hasn't written a bio yet."}</p>
        </div>

        <div className="profile-section">
            <h2 className="profile-section-title">My Sports & Skills</h2>
            {user.skillLevels && Object.keys(user.skillLevels).length > 0 ? (
                <div className="sports-list">
                    {Object.entries(user.skillLevels).map(([sport, level]) => (
                        <div className="sport-item" key={sport}>
                            <div className="sport-info">
                                <span className="sport-name">{sport}</span>
                                <span className="skill-level-badge">{level}</span>
                            </div>
                            <div className="sport-actions">
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="no-sports-message">You haven't added any sports yet. Add one in your profile settings!</p>
            )}
        </div>
        
        <div className="profile-section">
            <button className="logout-btn" onClick={handleLogout}>
                <icons.LogOut className="btn-icon" />
                Log Out
            </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
