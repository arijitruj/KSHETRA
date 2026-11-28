import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Compass,
  Calendar,
  CloudSun,
  Utensils,
  Sparkles,
  BookOpen,
  Waves,
  Mountain,
  Route,
  Clock,
  Car,
  Navigation
} from 'lucide-react';
import api from '../services/api';
import { useJourney } from '../context/JourneyContext';
import StateMap from '../components/map/StateMap';
import './StatePage.css';

const StatePage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { clearJourney, addDestination } = useJourney();

  const [stateData, setStateData] = useState(null);
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [planningRoute, setPlanningRoute] = useState(false);

  const handlePlanStateRoute = async () => {
    setPlanningRoute(true);
    try {
      const res = await api.get(`/destinations?state=${slug}&limit=8`);
      const places = res.data.data || [];
      if (places.length > 0) {
        clearJourney();
        places.forEach((p) => addDestination(p));
        navigate('/planner');
      } else {
        navigate('/planner');
      }
    } catch (err) {
      console.error('Error planning state route:', err);
      navigate('/planner');
    } finally {
      setPlanningRoute(false);
    }
  };

  const handleLoadItinerary = (itinerary) => {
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

  useEffect(() => {
    const fetchStateAndItineraries = async () => {
      setLoading(true);
      try {
        const [stateRes, itinRes] = await Promise.all([
          api.get(`/states/${slug}`),
          api.get(`/itineraries/curated?state=${slug}`).catch(() => ({ data: { data: [] } }))
        ]);
        setStateData(stateRes.data.data);
        setItineraries(itinRes.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load state:', err);
        setError(`Could not find state records for '${slug}'.`);
        setLoading(false);
      }
    };
    fetchStateAndItineraries();
  }, [slug]);

  if (loading) {
    return (
      <div className="state-page-loading">
        <Compass className="spinning-compass" size={40} />
        <p>Curating Regional Heritage & Geographical Records...</p>
      </div>
    );
  }

  if (error || !stateData) {
    return (
      <div className="state-page-error">
        <h2>State Exploration Unavailable</h2>
        <p>{error || 'The requested state could not be located in the database.'}</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} />
          <span>Return to India Explorer</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="state-page-container">
      {/* Back Navigation Bar */}
      <div className="state-breadcrumb-bar">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          <span>Return to National Map</span>
        </Link>
        <div className="breadcrumb-tags">
          <span className="badge badge-terracotta">{stateData.region} India</span>
          <span className="badge badge-slate">
            {stateData.type === 'state' ? 'State of Bharat' : 'Union Territory'}
          </span>
          {stateData.isFeatured && (
            <span className="badge badge-gold">
              <Sparkles size={11} />
              <span>Comprehensive Regional Deep-Dive</span>
            </span>
          )}
        </div>
      </div>

      {/* Hero Editorial Header Banner */}
      <section className="state-hero-section">
        <div className="state-hero-text">
          <h1 className="state-hero-title">{stateData.name}</h1>
          <p className="state-hero-tagline">{stateData.tagline}</p>
          <p className="state-hero-overview">{stateData.overview}</p>

          <div className="state-quick-facts-bar">
            {stateData.capital && (
              <div className="fact-item">
                <MapPin size={15} className="fact-icon" />
                <div>
                  <span className="fact-label">Capital City</span>
                  <strong className="fact-val">{stateData.capital}</strong>
                </div>
              </div>
            )}
            {stateData.bestTimeToVisit && (
              <div className="fact-item">
                <Calendar size={15} className="fact-icon" />
                <div>
                  <span className="fact-label">Best Season to Visit</span>
                  <strong className="fact-val">{stateData.bestTimeToVisit}</strong>
                </div>
              </div>
            )}
            {stateData.geography?.climate && (
              <div className="fact-item">
                <CloudSun size={15} className="fact-icon" />
                <div>
                  <span className="fact-label">Regional Climate</span>
                  <strong className="fact-val">{stateData.geography.climate}</strong>
                </div>
              </div>
            )}
          </div>

          {/* Direct Route Planning Action */}
          <div className="state-hero-route-action" style={{ marginTop: '1.5rem' }}>
            <button
              className="btn-primary state-plan-route-btn"
              onClick={handlePlanStateRoute}
              disabled={planningRoute}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.75rem 1.5rem', borderRadius: '9999px' }}
            >
              <Route size={16} />
              <span>{planningRoute ? 'Curating State Trail...' : `Plan Route Across ${stateData.name}`}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="state-hero-visual">
          <img
            src={stateData.heroImage}
            alt={stateData.name}
            className="state-hero-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          {stateData.abbr && (
            <div className="state-abbr-badge">{stateData.abbr}</div>
          )}
        </div>
      </section>

      {/* Main Content Grid: Left Cultural Details, Right Map & Cities */}
      <div className="state-layout-grid">
        {/* Left Column: Culture, History & Geography */}
        <div className="state-narrative-col">
          {/* Geography Highlights */}
          {stateData.geography && (
            <div className="content-block">
              <div className="block-header">
                <Mountain size={18} className="block-icon" />
                <h3>Geographical Landscape</h3>
              </div>
              <p className="block-text">{stateData.geography.terrain}</p>
              {stateData.geography.rivers && stateData.geography.rivers.length > 0 && (
                <div className="tags-row">
                  <span className="tag-row-label">Prominent Rivers:</span>
                  {stateData.geography.rivers.map((r, i) => (
                    <span key={i} className="content-pill">
                      <Waves size={12} />
                      <span>{r}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Cultural Highlights: Cuisine, Festivals, Dance */}
          {stateData.culture && (
            <div className="content-block">
              <div className="block-header">
                <Sparkles size={18} className="block-icon" />
                <h3>Cultural Heritage & Living Traditions</h3>
              </div>

              {stateData.culture.cuisine && stateData.culture.cuisine.length > 0 && (
                <div className="culture-subgroup">
                  <h4 className="culture-subtitle">
                    <Utensils size={14} />
                    <span>Culinary Signatures</span>
                  </h4>
                  <div className="pills-cluster">
                    {stateData.culture.cuisine.map((item, i) => (
                      <span key={i} className="culture-pill culinary">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {stateData.culture.festivals && stateData.culture.festivals.length > 0 && (
                <div className="culture-subgroup">
                  <h4 className="culture-subtitle">
                    <Calendar size={14} />
                    <span>Celebrated Festivals</span>
                  </h4>
                  <div className="pills-cluster">
                    {stateData.culture.festivals.map((item, i) => (
                      <span key={i} className="culture-pill festival">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {stateData.culture.danceForms && stateData.culture.danceForms.length > 0 && (
                <div className="culture-subgroup">
                  <h4 className="culture-subtitle">
                    <Sparkles size={14} />
                    <span>Performing Arts & Folk Dances</span>
                  </h4>
                  <div className="pills-cluster">
                    {stateData.culture.danceForms.map((item, i) => (
                      <span key={i} className="culture-pill dance">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* History & Key Eras */}
          {stateData.history && (
            <div className="content-block">
              <div className="block-header">
                <BookOpen size={18} className="block-icon" />
                <h3>Historical Epochs & Heritage</h3>
              </div>
              <p className="block-text">{stateData.history.summary}</p>

              {stateData.history.keyEras && stateData.history.keyEras.length > 0 && (
                <div className="timeline-list">
                  {stateData.history.keyEras.map((era, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-body">
                        <strong className="timeline-era-title">{era.era}</strong>
                        <p className="timeline-era-desc">{era.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Interactive State Map & Cities Grid */}
        <div className="state-map-col">
          <div className="content-block map-card-block">
            <div className="block-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={18} className="block-icon" />
                <h3 style={{ margin: 0 }}>Interactive State Map</h3>
              </div>
              <button
                className="btn-secondary"
                onClick={handlePlanStateRoute}
                style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Route size={13} />
                <span>Optimize Route</span>
              </button>
            </div>
            <p className="block-subdesc">
              Select any regional hub or city marker to deep-dive into categorized destinations.
            </p>
            {/* Embedded State Map */}
            <StateMap stateData={stateData} />
          </div>

          {/* Cities Section */}
          <div className="content-block cities-block">
            <div className="block-header">
              <MapPin size={18} className="block-icon" />
              <h3>Major Exploration Cities</h3>
            </div>

            {stateData.cities && stateData.cities.length > 0 ? (
              <div className="state-cities-stack">
                {stateData.cities.map((city) => (
                  <Link
                    key={city._id || city.slug}
                    to={`/city/${city.slug}`}
                    className="state-city-card"
                  >
                    <img
                      src={city.heroImage}
                      alt={city.name}
                      className="city-card-thumb"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="city-card-details">
                      <div className="city-card-header">
                        <h4 className="city-card-name">{city.name}</h4>
                        {city.isFeatured && (
                          <span className="badge badge-terracotta">Featured Hub</span>
                        )}
                      </div>
                      <p className="city-card-tagline">{city.tagline}</p>
                      <span className="city-enter-cue">
                        <span>Explore Places & Build Journey</span>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="empty-cities-notice">
                <p>
                  Additional municipal records for {stateData.name} are being cataloged in MongoDB.
                </p>
              </div>
            )}
          </div>

          {/* Curated State Itineraries Section */}
          <div className="content-block state-itineraries-block">
            <div className="block-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Sparkles size={18} className="block-icon" />
                <div>
                  <h3 style={{ margin: 0 }}>Curated Regional Itineraries</h3>
                  <span className="itinerary-block-subtitle">Pre-sequenced cultural circuit for {stateData.name}</span>
                </div>
              </div>
            </div>

            {itineraries.length > 0 ? (
              <div className="state-itineraries-list">
                {itineraries.map((itin) => (
                  <div key={itin._id} className="state-itinerary-card">
                    <div className="state-itin-head">
                      <div className="state-itin-title-row">
                        <Route size={16} className="itin-route-icon" />
                        <h4 className="state-itin-title">{itin.title}</h4>
                      </div>
                      <span className="state-itin-badge">
                        <Car size={12} />
                        <span>{itin.travelMode || 'Driving'} Route</span>
                      </span>
                    </div>

                    <div className="state-itin-metrics">
                      <span className="itin-metric-chip">
                        <MapPin size={12} />
                        <span>{itin.destinations?.length || 0} Curated Stops</span>
                      </span>
                      {itin.routeSummary?.totalDistanceKm && (
                        <span className="itin-metric-chip">
                          <Navigation size={12} />
                          <span>{itin.routeSummary.totalDistanceKm} km Circuit</span>
                        </span>
                      )}
                      {itin.routeSummary?.totalDurationMin && (
                        <span className="itin-metric-chip">
                          <Clock size={12} />
                          <span>~{Math.round(itin.routeSummary.totalDurationMin / 60)} hrs travel</span>
                        </span>
                      )}
                    </div>

                    {itin.destinations && itin.destinations.length > 0 && (
                      <div className="state-itin-stops-cluster">
                        <span className="stops-cluster-title">Route Sequenced Path:</span>
                        <div className="stops-pills-row">
                          {itin.destinations.map((d, idx) => (
                            <span key={idx} className="stop-pill-tag">
                              <span className="stop-pill-num">{idx + 1}</span>
                              <span className="stop-pill-label">{d.destination?.name || 'Landmark'}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="state-itin-actions">
                      <button
                        className="btn-primary state-launch-itin-btn"
                        onClick={() => handleLoadItinerary(itin)}
                      >
                        <Compass size={14} />
                        <span>Load & Launch Itinerary Route</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="state-itinerary-fallback">
                <p>Ready to curate your personalized exploration trail across {stateData.name}?</p>
                <button className="btn-primary" onClick={handlePlanStateRoute} disabled={planningRoute}>
                  <Route size={14} />
                  <span>{planningRoute ? 'Sequencing Route...' : `Plan Route Across ${stateData.name}`}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatePage;
