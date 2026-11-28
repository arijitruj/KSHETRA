import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, ArrowRight, MapPin, Compass } from 'lucide-react';
import { useJourney } from '../../context/JourneyContext';
import './JourneyDrawer.css';

const JourneyDrawer = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { selectedDestinations, count, removeDestination, clearJourney } = useJourney();

  if (!isOpen) return null;

  const handleBuildRoute = () => {
    onClose();
    navigate('/planner');
  };

  return (
    <div className="journey-drawer-overlay" onClick={onClose}>
      <aside
        className="journey-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="My Journey Tray"
      >
        {/* Header */}
        <div className="drawer-header">
          <div className="drawer-title-group">
            <span className="badge badge-terracotta">My Journey</span>
            <h3 className="drawer-heading">Selected Places ({count})</h3>
          </div>
          <button className="drawer-close-btn" onClick={onClose} title="Close drawer">
            <X size={20} />
          </button>
        </div>

        {/* Content List */}
        <div className="drawer-content">
          {count === 0 ? (
            <div className="drawer-empty-state">
              <div className="empty-icon-circle">
                <Compass size={32} />
              </div>
              <h4 className="empty-title">Your journey is empty</h4>
              <p className="empty-desc">
                Browse any city, explore different categories (food, temples, architecture), and click
                <strong> "Add to My Journey"</strong> to collect destinations.
              </p>
            </div>
          ) : (
            <div className="drawer-destinations-list">
              {selectedDestinations.map((dest, index) => (
                <div key={dest._id || dest.id || index} className="drawer-dest-card">
                  <div className="dest-card-number">{index + 1}</div>
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="dest-card-thumb"
                    loading="lazy"
                  />
                  <div className="dest-card-info">
                    <h5 className="dest-card-name">{dest.name}</h5>
                    <div className="dest-card-meta">
                      <span className="dest-category-pill">
                        {dest.category?.name || 'Attraction'}
                      </span>
                      {dest.recommendedDuration && (
                        <span className="dest-duration-text">
                          {dest.recommendedDuration} mins
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    className="dest-remove-btn"
                    onClick={() => removeDestination(dest._id || dest.id)}
                    title={`Remove ${dest.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {count > 0 && (
          <div className="drawer-footer">
            <div className="drawer-footer-top">
              <span className="stops-summary">
                <strong>{count}</strong> {count === 1 ? 'destination' : 'destinations'} collected
              </span>
              <button className="clear-all-btn" onClick={clearJourney}>
                Clear All
              </button>
            </div>
            <button className="btn-primary build-route-btn" onClick={handleBuildRoute}>
              <span>Build My Route</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};

export default JourneyDrawer;

