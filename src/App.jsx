import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink, Outlet, useOutletContext, Navigate, useNavigate } from 'react-router-dom';

// Firebase Imports
import { auth, db } from './firebase'; 
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, sendPasswordResetEmail } from 'firebase/auth';
import { collection, onSnapshot, query, addDoc, serverTimestamp, doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';


// CSS and Component Imports
import './components/Dashboard/Dashboard.css';
import FindAGame from './components/FindAGame/FindAGame';
import MyEvents from './components/MyEvents/MyEvents';
import Profile from './components/Profile/Profile';
import AddEvent from './components/AddEvent/AddEvent';
import EditProfile from './components/EditProfile/EditProfile';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ForgotPassword from './components/Auth/ForgotPassword';
import LandingPage from './components/LandingPage/LandingPage';

// --- ICONS ---
const icons = {
    Menu: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>,
    X: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>,
    Plus: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" /></svg>,
    LogOut: (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y2="12" x2="9" y1="12"/></svg>
};

// --- PROTECTED ROUTE COMPONENT ---
const ProtectedRoute = ({ user, children }) => {
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return children;
};


// --- LAYOUT COMPONENT ---
const AppLayout = ({ context }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { handleAddEventClick, handleLogout, user, handleProtectedNav } = context;
    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <div className="dashboard-container">
            <header className="header">
                 <div className="header-container">
                    <div className="header-left">
                        <Link to="/app" className="logo">SquadUp</Link>
                    </div>
                    <div className="header-right">
                        <nav className="desktop-nav">
                            <NavLink to="/app" end>Find a Game</NavLink>
                            <a href="#" onClick={() => handleProtectedNav('/app/my-events')}>My Events</a>
                            <a href="#" onClick={() => handleProtectedNav('/app/profile')}>Profile</a>
                        </nav>
                        <div className="profile-section">
                           {user ? (
                               <Link to="/app/profile" className="profile-link">
                                    <img className="profile-avatar" src={user.photoURL || `https://placehold.co/100x100/E2E8F0/4A5568?text=${user.displayName?.charAt(0)}`} alt="User Profile" />
                               </Link>
                           ) : (
                               <Link to="/login" className="signin-btn">Sign In</Link>
                           )}
                        </div>
                        <div className="mobile-menu-button-container">
                            <button onClick={() => setMobileMenuOpen(true)}><icons.Menu /></button>
                        </div>
                    </div>
                </div>
            </header>

            {isMobileMenuOpen && (
                 <div className="mobile-menu-overlay" onClick={closeMobileMenu}>
                    <div className="mobile-menu" onClick={e => e.stopPropagation()}>
                        <div className="mobile-menu-header">
                            <h2>Menu</h2>
                            <button onClick={closeMobileMenu}><icons.X /></button>
                        </div>
                        <nav className="mobile-nav">
                            <Link to="/app" onClick={closeMobileMenu}>Find a Game</Link>
                            <a href="#" onClick={() => { closeMobileMenu(); handleProtectedNav('/app/my-events'); }}>My Events</a>
                            <a href="#" onClick={() => { closeMobileMenu(); handleProtectedNav('/app/profile'); }}>Profile</a>
                            <div className="divider"></div>
                            {user && <a href="#" className="mobile-logout-link" onClick={handleLogout}><icons.LogOut className="logout-icon" />Logout</a>}
                        </nav>
                    </div>
                </div>
            )}
            
            <main>
                <Outlet context={context} />
            </main>

            <div className="fab-container">
                <button className="fab" onClick={handleAddEventClick}>
                    <icons.Plus />
                </button>
            </div>
        </div>
    );
};

// --- MAIN APP COMPONENT ---
const App = () => {
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [allEvents, setAllEvents] = useState([]);
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [isEditProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const userRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
            setUser({ ...currentUser, ...docSnap.data() });
        } else {
            setUser(currentUser);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "events"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const eventsData = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        eventsData.push({ 
            id: doc.id, 
            ...data,
            dateTime: data.dateTime?.toDate ? data.dateTime.toDate().toISOString() : data.dateTime,
        });
      });
      setAllEvents(eventsData);
    });
    return () => unsubscribe();
  }, []);

  const handleRegister = async (email, password, displayName) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    const userRef = doc(db, "users", userCredential.user.uid);
    await setDoc(userRef, {
        uid: userCredential.user.uid,
        email,
        displayName,
        createdAt: serverTimestamp()
    });
    navigate('/app');
  };

  const handleLogin = async (email, password) => {
    await signInWithEmailAndPassword(auth, email, password);
    navigate('/app');
  };

  const handleLogout = async () => {
      await signOut(auth);
      navigate('/login');
  }

  const handleResetPassword = async (email) => {
    await sendPasswordResetEmail(auth, email);
  };

  const handleSaveNewEvent = async (newEventData) => {
    // ...
  };

  const handleSaveProfile = async (updatedData) => {
    // ...
  };
  
  const handleProtectedAction = (action) => {
      if (!user) {
          navigate('/login');
      } else {
          action();
      }
  }
  
  const handleProtectedNav = (path) => {
      if (!user) {
          navigate('/login');
      } else {
          navigate(path);
      }
  }

  const contextValue = {
    user,
    db,
    allEvents,
    handleLogout,
    handleProtectedNav,
    handleAddEventClick: () => handleProtectedAction(() => setAddModalOpen(true)),
    handleEditProfileClick: () => handleProtectedAction(() => setEditProfileModalOpen(true)) 
  };
  
  if (loading) {
      return <div>Loading...</div>; // Or a spinner component
  }

  return (
    <>
      {isAddModalOpen && <AddEvent onClose={() => setAddModalOpen(false)} onSave={handleSaveNewEvent} />}
      {isEditProfileModalOpen && <EditProfile user={user} onClose={() => setEditProfileModalOpen(false)} onSave={handleSaveProfile} />}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register onRegister={handleRegister} />} />
        <Route path="/forgot-password" element={<ForgotPassword onResetPassword={handleResetPassword} />} />
        <Route 
          path="/app" 
          element={<AppLayout context={contextValue} />}
        >
          <Route index element={<FindAGame />} />
          <Route 
            path="my-events" 
            element={
              <ProtectedRoute user={user}>
                <MyEvents />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="profile" 
            element={
              <ProtectedRoute user={user}>
                <Profile />
              </ProtectedRoute>
            } 
          />
        </Route>
      </Routes>
    </>
  );
}

const AppWrapper = () => (
    <Router>
        <App />
    </Router>
);

export default AppWrapper;
