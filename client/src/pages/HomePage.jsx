import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MapPin,
  ArrowRight,
  Sparkles,
  Route,
  Landmark,
  Utensils,
  BookOpen,
  Layers,
  Database
} from 'lucide-react';
import api from '../services/api';
import IndiaMap from '../components/map/IndiaMap';
import './HomePage.css';

const HomePage = () => {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGridRegion, setSelectedGridRegion] = useState('all');

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const res = await api.get('/states');
        setStates(res.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch states:', err);
        setLoading(false);
      }
    };
    fetchStates();
  }, []);

  const gridRegions = [
    { id: 'all', label: 'All 36 States & UTs' },
    { id: 'Northern', label: 'North' },
    { id: 'Southern', label: 'South' },
    { id: 'Eastern', label: 'East' },
    { id: 'Western', label: 'West' },
    { id: 'Central', label: 'Central' },
    { id: 'North-East', label: 'North-East' }
  ];

  const filteredStates = states.filter((st) => {
    if (selectedGridRegion === 'all') return true;
    return st.region === selectedGridRegion;
  });

  return (
    <div className="home-container">
      {/* Editorial Hero Header */}
      <section className="hero-editorial">
        <div className="hero-badge-row">
          <span className="badge badge-terracotta">
            <Sparkles size={13} />
            Bharat Geographical Exploration
          </span>
        </div>
        <h1 className="hero-headline">
          Explore India Geographically. <br />
          <span>Curate Destinations. Optimise Journeys.</span>
        </h1>
        <p className="hero-subhead">
          Navigate 28 States and 8 Union Territories across India.
          Deep-dive into historic cities, discover authentic culinary legacies, and let our
          route sequencer automatically optimize your travel path.
        </p>

        {/* Quick Highlights Counters */}
        <div className="hero-metrics-bar">
          <div className="metric-item">
            <span className="metric-number">36</span>
            <span className="metric-label">States & UTs</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-item">
            <span className="metric-number">57</span>
            <span className="metric-label">National Cities</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-item">
            <span className="metric-number">86+</span>
            <span className="metric-label">Curated Destinations</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-item">
            <span className="metric-number">12</span>
            <span className="metric-label">State Circuits</span>
          </div>
        </div>
      </section>

      {/* Centerpiece: India Map */}
      <section className="map-section">
        <div className="map-section-header">
          <div>
            <h2 className="map-section-title">Select Any State to Begin Your Journey</h2>
          </div>
          <p className="map-section-desc">
            Hover over any state to preview cultural insights, capitals, and heritage summaries.
            Click to enter that state’s dedicated exploration page.
          </p>
        </div>

        {/* The Leaflet Map Component */}
        <IndiaMap statesData={states} />
      </section>

      {/* States Showcase - Equal for all states */}
      <section id="featured-states" className="featured-section">
        <div className="section-header">
          <span className="badge badge-terracotta">Pan-India Geographic Directory</span>
          <h2 className="section-title">Explore India by State & Region</h2>
          <p className="section-description">
            Discover the distinctive architectural epochs, living traditions, and historic cities of every state.
          </p>

          {/* Region Tabs */}
          <div className="region-filter-tabs" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1.25rem', flexWrap: 'wrap' }}>
            {gridRegions.map((reg) => (
              <button
                key={reg.id}
                className={`region-pill ${selectedGridRegion === reg.id ? 'active' : ''}`}
                onClick={() => setSelectedGridRegion(reg.id)}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="states-loading">Loading regional datasets from MongoDB...</div>
        ) : (
          <div className="states-grid">
            {filteredStates.map((st, i) => (   // i used for staggered animation

              <div key={st._id} className="state-card" style={{animationDelay: `${i * 0.1}s`}}>
                <div className="state-card-media">
                  <img
                    src={st.heroImage}
                    alt={st.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="state-card-overlay">
                    <span className="state-region-tag">{st.region} India</span>
                  </div>
                </div>
                <div className="state-card-body">
                  <div className="state-card-header">
                    <h3 className="state-name">{st.name}</h3>
                    <span className="state-abbr">{st.abbr}</span>
                  </div>
                  <p className="state-tagline">{st.tagline}</p>
                  <div className="state-card-footer">
                    <div className="state-capital">
                      <MapPin size={14} />
                      <span>Capital: <strong>{st.capital}</strong></span>
                    </div>
                    <Link to={`/state/${st.slug}`} className="btn-ghost explore-link">
                      <span>Explore State</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* The Kshetra Experience: What the Platform is About */}
      <section className="architecture-section">
        <div className="architecture-inner">
          <div className="architecture-left">
            <span className="badge badge-gold">
              <Compass size={13} />
              The Kshetra Travel Philosophy
            </span>
            <h2 className="architecture-heading">
              The Art of Thoughtful Indian Travel: <br />
              From Regional Discovery to Seamless Routes
            </h2>
            <p className="architecture-body">
              Kshetra was crafted to celebrate the immense civilisational tapestry of Bharat.
              Rather than generic tour packages or rushed commercial templates, Kshetra gives you
              the freedom to explore all 36 States and Union Territories geographically, discover
              authentic cultural legacies, and automatically transform your wishlist of destinations
              into an efficient, beautifully organized journey.
            </p>

            <div className="architecture-points">
              <div className="arch-point">
                <Landmark className="arch-icon" size={20} />
                <div>
                  <strong>Authentic Regional Heritage</strong>
                  <span>Immerse in ancient dynasties, living temple architecture, folk traditions, and local artisanal crafts across every state.</span>
                </div>
              </div>
              <div className="arch-point">
                <Utensils className="arch-icon" size={20} />
                <div>
                  <strong>Culinary & Cultural Diversity</strong>
                  <span>Discover authentic regional feasts, historic tea rooms, and century-old street food corners curated with respect for culinary roots.</span>
                </div>
              </div>
              <div className="arch-point">
                <Route className="arch-icon" size={20} />
                <div>
                  <strong>Intelligent Travel Optimization</strong>
                  <span>Select any combination of monuments, ghats, and bazaars. Our route sequencer automatically calculates the smoothest travel order to save transit hours.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="architecture-right">
            <div className="viva-badge-card">
              <span className="viva-subtitle">How Your Journey Takes Shape</span>
              <div className="pipeline-steps">
                <div className="pipeline-step">
                  <div className="step-num">01</div>
                  <div className="step-text">
                    <strong>Select Any State</strong>
                    <span>Explore historical epochs, regional geography, and major cities on the national map</span>
                  </div>
                </div>
                <div className="pipeline-step">
                  <div className="step-num">02</div>
                  <div className="step-text">
                    <strong>Discover Historic Cities</strong>
                    <span>Browse 9 distinct categories with synchronized map pins and verified visiting hours</span>
                  </div>
                </div>
                <div className="pipeline-step">
                  <div className="step-num">03</div>
                  <div className="step-text">
                    <strong>Curate Your Journey Tray</strong>
                    <span>Bookmark places you want to visit across states and cities into your personal tray</span>
                  </div>
                </div>
                <div className="pipeline-step">
                  <div className="step-num">04</div>
                  <div className="step-text">
                    <strong>Generate Optimized Itinerary</strong>
                    <span>Get a timed day schedule, road distances, and one-click navigation directions</span>
                  </div>
                </div>
              </div>
              <Link to="/planner" className="btn-primary pipeline-action-btn">
                <span>Start Planning Your Itinerary</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
