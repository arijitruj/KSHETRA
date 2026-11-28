import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  Calendar,
  Clock,
  Navigation,
  Trash2,
  ArrowRight,
  Car,
  Footprints,
  Compass,
  MapPin,
  Sparkles,
  Layers
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useJourney } from '../context/JourneyContext';
import './SavedItinerariesPage.css';

const SavedItinerariesPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { clearJourney, addDestination } = useJourney();

  const [activeTab, setActiveTab] = useState('curated');
  const [myItineraries, setMyItineraries] = useState([]);
  const [curatedItineraries, setCuratedItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState('all');

  useEffect(() => {
    if (isAuthenticated) {
      setActiveTab('my');
      fetchMyItineraries();
    } else {
      setActiveTab('curated');
    }
    fetchCuratedItineraries();
  }, [isAuthenticated]);

  const fetchMyItineraries = async () => {
    try {
      const res = await api.get('/itineraries/my');
      setMyItineraries(res.data.data || []);
    } catch (err) {
      console.error('Failed to load my itineraries:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCuratedItineraries = async () => {
    try {
      const res = await api.get('/itineraries/curated');
      setCuratedItineraries(res.data.data || []);
    } catch (err) {
      console.error('Failed to load curated itineraries:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenInPlanner = (itinerary) => {
    clearJourney();
    if (itinerary.destinations && itinerary.destinations.length > 0) {
      itinerary.destinations.forEach((item) => {
        if (item.destination) {
          addDestination(item.destination);
        }
      });
    }
    navigate('/planner');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this saved itinerary?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/itineraries/${id}`);
      setMyItineraries((prev) => prev.filter((it) => it._id !== id));
      setDeletingId(null);
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete itinerary');
      setDeletingId(null);
    }
  };

  const formatHoursMinutes = (totalMinutes) => {
    if (!totalMinutes) return '0m';
    const hrs = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hrs === 0) return `${mins} mins`;
    if (mins === 0) return `${hrs} hrs`;
    return `${hrs}h ${mins}m`;
  };

  const displayedList = activeTab === 'my' ? myItineraries : curatedItineraries.filter((it) => {
    if (selectedRegion === 'all') return true;
    return it.state?.region === selectedRegion;
  });

  const regions = [
    { id: 'all', label: 'All 36 States & UTs' },
    { id: 'Northern', label: 'North' },
    { id: 'Southern', label: 'South' },
    { id: 'Eastern', label: 'East' },
    { id: 'Western', label: 'West' },
    { id: 'Central', label: 'Central' },
    { id: 'North-East', label: 'North-East' }
  ];

  return (
    <div className="saved-page-container">
      {/* Header */}
      <div className="saved-header">
        <span className="badge badge-terracotta">
          <Bookmark size={13} />
          Pan-India Journey Vault
        </span>
        <h1 className="saved-title">Curated & Saved Itineraries</h1>
        <p className="saved-subtitle">
          Explore comprehensive circuits covering all 36 States & Union Territories, or revisit personalized routes saved to your account.
        </p>

        {/* Tab Switcher */}
        <div className="saved-tab-pills">
          <button
            className={`saved-tab-pill ${activeTab === 'curated' ? 'active' : ''}`}
            onClick={() => setActiveTab('curated')}
          >
            <Sparkles size={15} />
            <span>All 36 State Itineraries ({curatedItineraries.length})</span>
          </button>
          {isAuthenticated && (
            <button
              className={`saved-tab-pill ${activeTab === 'my' ? 'active' : ''}`}
              onClick={() => setActiveTab('my')}
            >
              <Bookmark size={15} />
              <span>My Saved Vault ({myItineraries.length})</span>
            </button>
          )}
        </div>

        {/* Region Filter for Curated List */}
        {activeTab === 'curated' && (
          <div className="curated-region-filters">
            {regions.map((reg) => (
              <button
                key={reg.id}
                className={`curated-filter-pill ${selectedRegion === reg.id ? 'active' : ''}`}
                onClick={() => setSelectedRegion(reg.id)}
              >
                {reg.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading ? (
        <div className="saved-loading">
          <Compass className="spinning-compass" size={36} />
          <p>Retrieving regional itineraries and map routes from MongoDB...</p>
        </div>
      ) : activeTab === 'my' && !isAuthenticated ? (
        <div className="saved-auth-gate glass-panel">
          <Bookmark size={40} className="gate-icon" />
          <h3>Sign In to Access Your Saved Routes</h3>
          <p>
            You must be logged in to store and manage personal journey routes. Use the instant demo
            login in the top right to explore with a pre-configured account.
          </p>
        </div>
      ) : displayedList.length === 0 ? (
        <div className="saved-empty-state glass-panel">
          <div className="saved-empty-circle">
            <Compass size={40} />
          </div>
          <h3>{activeTab === 'my' ? 'No Personal Itineraries Saved Yet' : 'No Itineraries Found for this Region'}</h3>
          <p>
            {activeTab === 'my'
              ? 'Explore states across India, collect destinations into your journey tray, optimize your sequence, and save your custom trail.'
              : 'Try selecting another regional filter above to browse other state itineraries.'}
          </p>
          <button className="btn-primary" onClick={() => setActiveTab('curated')}>
            <Sparkles size={16} />
            <span>Browse All 36 State Itineraries</span>
          </button>
        </div>
      ) : (
        <div className="saved-grid">
          {displayedList.map((it) => {
            const cityName = it.city?.name || it.state?.name || 'India Journey';
            const cityImg = it.state?.heroImage || it.city?.heroImage || 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
            const destCount = it.destinations?.length || 0;
            const distance = it.routeSummary?.totalDistanceKm || (destCount * 4.2).toFixed(1);
            const duration = it.routeSummary?.totalDurationMin || (destCount * 45);
            const createdDate = new Date(it.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });

            return (
              <div key={it._id} className="saved-card glass-panel">
                {/* Media Banner */}
                <div className="saved-card-media">
                  <img
                    src={cityImg}
                    alt={cityName}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="saved-card-overlay">
                    <span className="saved-city-tag">
                      <MapPin size={12} />
                      <span>{it.state?.name ? `${it.state.name}` : cityName}</span>
                    </span>
                    <span className="saved-mode-tag">
                      {it.travelMode === 'walking' ? (
                        <>
                          <Footprints size={12} />
                          <span>Walking</span>
                        </>
                      ) : (
                        <>
                          <Car size={12} />
                          <span>Driving Circuit</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {/* Body Details */}
                <div className="saved-card-body">
                  <h3 className="saved-itinerary-title">{it.title}</h3>
                  <div className="saved-date-row">
                    <Calendar size={13} />
                    <span>{activeTab === 'curated' ? `${it.state?.region || 'India'} Region` : `Saved on ${createdDate}`}</span>
                  </div>

                  {/* Metrics Bar */}
                  <div className="saved-metrics-bar">
                    <div className="saved-metric">
                      <span className="sm-label">Stops</span>
                      <strong className="sm-val">{destCount} places</strong>
                    </div>
                    <div className="sm-divider"></div>
                    <div className="saved-metric">
                      <span className="sm-label">Distance</span>
                      <strong className="sm-val">{distance} km</strong>
                    </div>
                    <div className="sm-divider"></div>
                    <div className="saved-metric">
                      <span className="sm-label">Duration</span>
                      <strong className="sm-val">{formatHoursMinutes(duration)}</strong>
                    </div>
                  </div>

                  {/* Destination Thumbnails Preview */}
                  <div className="saved-dest-preview-row">
                    {it.destinations?.slice(0, 4).map((dItem, i) => (
                      <div key={i} className="preview-thumb-wrap" title={dItem.destination?.name}>
                        {dItem.destination?.heroImage ? (
                          <img
                            src={dItem.destination.heroImage}
                            alt={dItem.destination?.name || 'Stop'}
                            className="preview-thumb"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=300&q=80';
                            }}
                          />
                        ) : (
                          <div className="preview-thumb-fallback">
                            <MapPin size={12} />
                          </div>
                        )}
                        <span className="preview-seq">{i + 1}</span>
                      </div>
                    ))}
                    {destCount > 4 && (
                      <div className="preview-more-badge">+{destCount - 4}</div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="saved-card-actions">
                    <button
                      className="btn-primary open-planner-btn"
                      onClick={() => handleOpenInPlanner(it)}
                    >
                      <Compass size={15} />
                      <span>Launch in Planner</span>
                      <ArrowRight size={15} />
                    </button>
                    {activeTab === 'my' && (
                      <button
                        className="btn-ghost delete-itinerary-btn"
                        onClick={() => handleDelete(it._id)}
                        disabled={deletingId === it._id}
                        title="Delete itinerary"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SavedItinerariesPage;
