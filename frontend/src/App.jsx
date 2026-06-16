import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import MentorChat from './components/MentorChat';
import ResumeReview from './components/ResumeReview';
import Profile from './components/Profile';

function App() {
  const [currentView, setCurrentView] = useState('landing');

  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="app-container">
      {currentView === 'landing' && <LandingPage onStart={() => handleNavigate('dashboard')} />}
      {currentView === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
      {currentView === 'chat' && <MentorChat onNavigate={handleNavigate} />}
      {currentView === 'resume' && <ResumeReview onNavigate={handleNavigate} />}
      {currentView === 'profile' && <Profile onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;
