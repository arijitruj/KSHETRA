import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import JourneyDrawer from './components/journey/JourneyDrawer';
import AuthModal from './components/auth/AuthModal';
import HomePage from './pages/HomePage';
import StatePage from './pages/StatePage';
import CityPage from './pages/CityPage';
import PlannerPage from './pages/PlannerPage';
import SavedItinerariesPage from './pages/SavedItinerariesPage';
import SplashScreen from './components/intro/SplashScreen';

function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [journeyDrawerOpen, setJourneyDrawerOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <div className="app-container">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Main content – hidden while splash is visible */}
      <div
        className="app-body"
        style={{
          opacity: showSplash ? 0 : 1,
          transition: 'opacity 0.5s ease',
        }}
      >
        {/* Global Navigation Bar */}
        <Navbar onOpenAuth={() => setAuthModalOpen(true)} onToggleJourney={() => setJourneyDrawerOpen(prev => !prev)} />

        {/* Main Page Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/state/:slug" element={<StatePage />} />
            <Route path="/city/:slug" element={<CityPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/saved-itineraries" element={<SavedItinerariesPage />} />
          </Routes>
        </main>

        {/* Slide-out Persistent Journey Drawer */}
        <JourneyDrawer isOpen={journeyDrawerOpen} onClose={() => setJourneyDrawerOpen(false)} />

        {/* Authentication Modal */}
        <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
      </div>
    </div>
  );
}

export default App;

