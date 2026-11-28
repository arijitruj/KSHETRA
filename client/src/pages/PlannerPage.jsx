import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Route,
  Navigation,
  Car,
  Footprints,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Save,
  RotateCcw,
  BookOpen,
  Compass,
  Check,
  AlertCircle,
  ExternalLink,
  MapPin
} from 'lucide-react';
import api from '../services/api';
import { useJourney } from '../context/JourneyContext';
import { useAuth } from '../context/AuthContext';
import RouteMap from '../components/planner/RouteMap';
import ItineraryTimeline from '../components/planner/ItineraryTimeline';
import AlgorithmExplainerModal from '../components/planner/AlgorithmExplainerModal';
import './PlannerPage.css';

const PlannerPage = () => {
  const navigate = useNavigate();
  const {
    selectedDestinations,
    count,
    removeDestination,
    clearJourney,
    setOrderedDestinations,
    addDestination
  } = useJourney();

  const { isAuthenticated } = useAuth();

  const [travelMode, setTravelMode] = useState('driving');
  const [startDestinationId, setStartDestinationId] = useState('');
  const [startTimeMinutes, setStartTimeMinutes] = useState(540); // 09:00 AM

  // All 36 states for instant circuit loading
  const [allStates, setAllStates] = useState([]);

  useEffect(() => {
    api.get('/states')
      .then((res) => setAllStates(res.data.data || []))
      .catch((err) => console.error('Failed to load states for planner:', err));
  }, []);

  // Optimized route results state
  const [optimizedData, setOptimizedData] = useState(null);
  const [optimizing, setOptimizing] = useState(false);
  const [optimizeError, setOptimizeError] = useState(null);

  // Modals state
  const [explainerOpen, setExplainerOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [itineraryTitle, setItineraryTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Generate Google Maps Directions URL for the entire sequenced route
  const googleMapsRouteUrl = useMemo(() => {
    const list = optimizedData?.orderedDestinations || selectedDestinations;
    if (!list || list.length < 2) return '';
    const points = list
      .map((d) => {
        const coords = d.location?.coordinates || d.coordinates;
        return coords ? `${coords[1]},${coords[0]}` : null;
      })
      .filter(Boolean);

    if (points.length < 2) return '';
    const origin = points[0];
    const destination = points[points.length - 1];
    const waypoints = points.slice(1, points.length - 1).join('|');
    const mode = travelMode === 'walking' ? 'walking' : 'driving';
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&waypoints=${waypoints}&travelmode=${mode}`;
  }, [optimizedData, selectedDestinations, travelMode]);

  // Trigger optimization whenever destinations list or travel mode changes
  const runOptimization = async (destList = selectedDestinations, mode = travelMode, startId = startDestinationId) => {
    if (!destList || destList.length === 0) {
      setOptimizedData(null);
      return;
    }

    setOptimizing(true);
    setOptimizeError(null);

    try {
      const payload = {
        destinations: destList,
        travelMode: mode,
        startId: startId || undefined
      };

      const res = await api.post('/routes/optimize', payload);
      const data = res.data.data;
      setOptimizedData(data);
      if (data.orderedDestinations) {
        setOrderedDestinations(data.orderedDestinations);
      }
      setOptimizing(false);
    } catch (err) {
      console.error('Route optimization error:', err);
      setOptimizeError('Failed to optimize route sequence. Please try again.');
      setOptimizing(false);
    }
  };

  useEffect(() => {
    if (selectedDestinations.length > 0 && !optimizedData) {
      runOptimization();
    }
  }, [selectedDestinations.length]);

  // Load curated demo trails across India (supports state or city)
  const handleLoadDemoTrail = async (target = { city: 'new-delhi' }) => {
    try {
      setOptimizing(true);
      const queryParam = typeof target === 'string'
        ? `city=${target}`
        : target.state
        ? `state=${target.state}&limit=6`
        : `city=${target.city}&limit=6`;

      const res = await api.get(`/destinations?${queryParam}`);
      let places = res.data.data || [];
      if (places.length === 0) {
        const anyRes = await api.get('/destinations?limit=6');
        places = anyRes.data.data || [];
      }
      clearJourney();
      places.forEach((p) => addDestination(p));
      runOptimization(places, travelMode);
    } catch (err) {
      console.error('Failed to load demo trail:', err);
      setOptimizing(false);
    }
  };

  // Reordering handlers
  const handleMoveUp = (index) => {
    if (index <= 0 || !optimizedData?.orderedDestinations) return;
    const items = [...optimizedData.orderedDestinations];
    const temp = items[index - 1];
    items[index - 1] = items[index];
    items[index] = temp;
    setOrderedDestinations(items);
    runOptimization(items, travelMode, items[0]._id || items[0].id);
  };

  const handleMoveDown = (index) => {
    if (!optimizedData?.orderedDestinations || index >= optimizedData.orderedDestinations.length - 1) return;
    const items = [...optimizedData.orderedDestinations];
    const temp = items[index + 1];
    items[index + 1] = items[index];
    items[index] = temp;
    setOrderedDestinations(items);
    runOptimization(items, travelMode, items[0]._id || items[0].id);
  };

  const handleRemoveStop = (destId) => {
    removeDestination(destId);
    const remaining = selectedDestinations.filter((d) => (d._id || d.id) !== destId);
    runOptimization(remaining, travelMode);
  };

  // Save Itinerary Handler
  const handleSaveItinerary = async (e) => {
    e.preventDefault();
    if (!itineraryTitle.trim()) return;

    setSaving(true);
    try {
      const cityId = selectedDestinations[0]?.city?._id || selectedDestinations[0]?.city;
      const formattedDestinations = (optimizedData?.orderedDestinations || selectedDestinations).map(
        (d, idx) => ({
          destination: d._id || d.id,
          order: idx + 1
        })
      );

      const payload = {
        title: itineraryTitle.trim(),
        city: cityId,
        destinations: formattedDestinations,
        travelMode,
        routeSummary: {
          totalDistanceKm: optimizedData?.totalDistanceKm || 0,
          totalDurationMin: optimizedData?.totalTripDurationMin || 0,
          isRoadDistance: optimizedData?.isRoadDistance || false,
          polylineCoordinates: optimizedData?.polylineCoordinates || []
        }
      };

      await api.post('/itineraries', payload);
      setSaving(false);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveModalOpen(false);
        setSaveSuccess(false);
        setItineraryTitle('');
        navigate('/saved-itineraries');
      }, 1200);
    } catch (err) {
      console.error('Save error:', err);
      setSaving(false);
      alert('Failed to save itinerary. Make sure you are signed in.');
    }
  };

  const formatHoursMinutes = (totalMinutes) => {
    const hrs = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hrs === 0) return `${mins} mins`;
    if (mins === 0) return `${hrs} hrs`;
    return `${hrs}h ${mins}m`;
  };

  return (
    <div className="planner-page-container">
      {/* Top Header & Breadcrumbs */}
      <div className="planner-top-bar">
        <div className="planner-title-block">
          <Link to="/" className="planner-back-link">
            <ArrowLeft size={16} />
            <span>Back to India Explorer</span>
          </Link>
          <div className="planner-heading-row">
            <h1 className="planner-title">Intelligent Itinerary Planner</h1>
            <span className="badge badge-terracotta">
              <Sparkles size={12} />
              <span>TSP 2-Opt Optimizer</span>
            </span>
          </div>
        </div>

        {/* Algorithm Explainer & Save Actions */}
        <div className="planner-actions-row">
          <button
            className="btn-secondary explainer-btn"
            onClick={() => setExplainerOpen(true)}
          >
            <BookOpen size={16} />
            <span>How Optimization Works</span>
          </button>

          {count > 0 && googleMapsRouteUrl && (
            <a
              href={googleMapsRouteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary gmaps-route-btn"
              title="Open full sequenced route in Google Maps"
            >
              <Navigation size={15} />
              <span>Google Maps Route</span>
              <ExternalLink size={12} />
            </a>
          )}

          {count > 0 && (
            <button
              className="btn-primary save-itinerary-btn"
              onClick={() => {
                if (!isAuthenticated) {
                  alert('Please sign in from the top navbar to save itineraries to your account.');
                } else {
                  setItineraryTitle(
                    `India Journey Trail - ${new Date().toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}`
                  );
                  setSaveModalOpen(true);
                }
              }}
            >
              <Save size={16} />
              <span>Save Itinerary</span>
            </button>
          )}
        </div>
      </div>

      {/* Empty State when no places selected */}
      {count === 0 ? (
        <div className="planner-empty-state">
          <div className="empty-globe-circle">
            <Compass size={44} />
          </div>
          <h2 className="empty-heading">No Destinations Selected for Route Planning</h2>
          <p className="empty-message">
            Explore heritage landmarks, temples, sacred ghats, and royal palaces across India's states and cities, or load a curated national trail below.
          </p>

          <div className="empty-actions">
            <Link to="/" className="btn-primary">
              <span>Explore India States</span>
              <ArrowRight size={16} />
            </Link>

            <div className="demo-trails-header" style={{ width: '100%', marginTop: '1rem', textAlign: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>
                Or 1-Click Load Curated State & City Trails:
              </span>
            </div>

            <div className="demo-trails-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}>
              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'rajasthan' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Rajasthan Royal Forts Circuit</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'kerala' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Kerala Backwaters & Spice Trail</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'delhi' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Delhi Mughal & Imperial Trail</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'maharashtra' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Maharashtra Coast & Caves Circuit</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'uttar-pradesh' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>UP Sacred Ghats & Taj Mahal Trail</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'karnataka' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Karnataka Vijayanagara & Mysore</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'tamil-nadu' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Tamil Nadu Great Temple Trail</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'punjab' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Punjab Golden Temple Trail</span>
              </button>

              <button
                className="btn-secondary demo-trail-btn"
                onClick={() => handleLoadDemoTrail({ state: 'west-bengal' })}
                disabled={optimizing}
              >
                <Sparkles size={14} />
                <span>Bengal Renaissance Trail</span>
              </button>
            </div>

            {/* Selector for all 36 states */}
            {allStates.length > 0 && (
              <div className="planner-state-select-cluster" style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  Or load a circuit from any of India's 36 States & UTs:
                </span>
                <select
                  className="ctrl-select"
                  style={{ minWidth: '280px', borderRadius: '12px', padding: '8px 14px', background: 'rgba(255, 255, 255, 0.9)' }}
                  onChange={(e) => {
                    if (e.target.value) handleLoadDemoTrail({ state: e.target.value });
                  }}
                  defaultValue=""
                  disabled={optimizing}
                >
                  <option value="" disabled>-- Select State to Load Circuit --</option>
                  {allStates.map((st) => (
                    <option key={st.slug} value={st.slug}>
                      {st.name} ({st.region} India)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Controls Bar: Travel Mode, Starting Point, Recalculate */}
          <div className="planner-controls-card">
            <div className="controls-group">
              {/* Travel Mode Toggle */}
              <div className="ctrl-item">
                <label className="ctrl-label">Travel Mode</label>
                <div className="mode-toggle-group">
                  <button
                    className={`mode-toggle-btn ${travelMode === 'driving' ? 'active' : ''}`}
                    onClick={() => {
                      setTravelMode('driving');
                      runOptimization(selectedDestinations, 'driving', startDestinationId);
                    }}
                  >
                    <Car size={15} />
                    <span>Driving</span>
                  </button>
                  <button
                    className={`mode-toggle-btn ${travelMode === 'walking' ? 'active' : ''}`}
                    onClick={() => {
                      setTravelMode('walking');
                      runOptimization(selectedDestinations, 'walking', startDestinationId);
                    }}
                  >
                    <Footprints size={15} />
                    <span>Walking</span>
                  </button>
                </div>
              </div>

              {/* Starting Point Selector */}
              <div className="ctrl-item">
                <label className="ctrl-label">Starting Destination</label>
                <select
                  className="ctrl-select"
                  value={startDestinationId}
                  onChange={(e) => {
                    setStartDestinationId(e.target.value);
                    runOptimization(selectedDestinations, travelMode, e.target.value);
                  }}
                >
                  <option value="">Default (First Selected: {selectedDestinations[0]?.name})</option>
                  {selectedDestinations.map((d) => (
                    <option key={d._id || d.id} value={d._id || d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Start Time Selector */}
              <div className="ctrl-item">
                <label className="ctrl-label">Start Time</label>
                <select
                  className="ctrl-select"
                  value={startTimeMinutes}
                  onChange={(e) => setStartTimeMinutes(Number(e.target.value))}
                >
                  <option value={480}>08:00 AM</option>
                  <option value={540}>09:00 AM (Recommended)</option>
                  <option value={600}>10:00 AM</option>
                  <option value={660}>11:00 AM</option>
                  <option value={720}>12:00 PM</option>
                </select>
              </div>
            </div>

            {/* Recalculate Action */}
            <div className="controls-action-right">
              <button
                className="btn-secondary reoptimize-btn"
                onClick={() => runOptimization()}
                disabled={optimizing}
              >
                <RotateCcw size={15} className={optimizing ? 'spinning' : ''} />
                <span>{optimizing ? 'Optimizing Route...' : 'Recalculate Route'}</span>
              </button>
            </div>
          </div>

          {/* Route Summary Metrics Banner */}
          {optimizedData && (
            <div className="route-metrics-ribbon">
              <div className="metric-box">
                <span className="metric-title">Total Route Distance</span>
                <strong className="metric-val">
                  {optimizedData.totalDistanceKm} km
                </strong>
                <span className="metric-sub">
                  {optimizedData.isRoadDistance ? 'Road Distance (OSRM)' : 'Haversine Estimate'}
                </span>
              </div>

              <div className="metric-divider"></div>

              <div className="metric-box">
                <span className="metric-title">Estimated Travel Time</span>
                <strong className="metric-val">
                  {formatHoursMinutes(optimizedData.totalTravelTimeMin)}
                </strong>
                <span className="metric-sub">By {travelMode}</span>
              </div>

              <div className="metric-divider"></div>

              <div className="metric-box">
                <span className="metric-title">Total Visit Duration</span>
                <strong className="metric-val">
                  {formatHoursMinutes(optimizedData.totalVisitTimeMin)}
                </strong>
                <span className="metric-sub">Across {count} destinations</span>
              </div>

              <div className="metric-divider"></div>

              <div className="metric-box">
                <span className="metric-title">Total Journey Time</span>
                <strong className="metric-val accent-val">
                  {formatHoursMinutes(optimizedData.totalTripDurationMin)}
                </strong>
                <span className="metric-sub">Visit + Travel</span>
              </div>
            </div>
          )}

          {/* Main Route Content Split: Left Timeline, Right Interactive Route Map */}
          <div className="planner-main-split">
            {/* Left: Chronological Itinerary Schedule */}
            <div className="planner-timeline-panel">
              <div className="timeline-panel-header">
                <h3>Recommended Visiting Sequence</h3>
                <span className="stops-pill">{count} Stops Planned</span>
              </div>

              <ItineraryTimeline
                destinations={optimizedData?.orderedDestinations || selectedDestinations}
                legs={optimizedData?.legs || []}
                startTimeMinutes={startTimeMinutes}
                travelMode={travelMode}
                onMoveUp={handleMoveUp}
                onMoveDown={handleMoveDown}
                onRemove={handleRemoveStop}
              />
            </div>

            {/* Right: Interactive Route Map with Polyline & Numbered Pins */}
            <div className="planner-map-panel">
              <RouteMap
                destinations={optimizedData?.orderedDestinations || selectedDestinations}
                polylineCoordinates={optimizedData?.polylineCoordinates || []}
                isRoadDistance={optimizedData?.isRoadDistance}
                travelMode={travelMode}
              />
            </div>
          </div>
        </>
      )}

      {/* Algorithm Explainer Modal */}
      <AlgorithmExplainerModal
        isOpen={explainerOpen}
        onClose={() => setExplainerOpen(false)}
      />

      {/* Save Itinerary Modal */}
      {saveModalOpen && (
        <div className="save-modal-overlay" onClick={() => setSaveModalOpen(false)}>
          <div className="save-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="save-modal-title">Save Itinerary to Account</h3>
            <p className="save-modal-subtitle">
              Persist your optimized {count}-stop itinerary with road polyline geometry and timetable.
            </p>

            {saveSuccess ? (
              <div className="save-success-box">
                <Check size={24} className="save-success-icon" />
                <strong>Itinerary Saved Successfully!</strong>
                <span>Redirecting to your saved journeys...</span>
              </div>
            ) : (
              <form onSubmit={handleSaveItinerary} className="save-modal-form">
                <div className="form-group">
                  <label>Itinerary Name</label>
                  <input
                    type="text"
                    value={itineraryTitle}
                    onChange={(e) => setItineraryTitle(e.target.value)}
                    placeholder="e.g. Golden Triangle, Deccan Trail, or Coastal Voyage"
                    required
                  />
                </div>
                <div className="save-modal-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setSaveModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={saving}
                  >
                    {saving ? 'Saving to Database...' : 'Confirm & Save Route'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PlannerPage;
