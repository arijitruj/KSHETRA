import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Search,
  Compass,
  MapPin,
  Sparkles,
  Utensils,
  Landmark,
  Church,
  Palette,
  Building2,
  Soup,
  ShoppingBag,
  Trees,
  Filter,
  Check,
  Plus
} from 'lucide-react';
import api from '../services/api';
import CityMap from '../components/map/CityMap';
import DestinationCard from '../components/destination/DestinationCard';
import { useJourney } from '../context/JourneyContext';
import './CityPage.css';

// Lucide icon helper
const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'Landmark': return Landmark;
    case 'Church': return Church;
    case 'Palette': return Palette;
    case 'Building2': return Building2;
    case 'Utensils': return Utensils;
    case 'Soup': return Soup;
    case 'ShoppingBag': return ShoppingBag;
    case 'Trees': return Trees;
    case 'Compass':
    default: return Compass;
  }
};

const CityPage = () => {
  const { slug = 'new-delhi' } = useParams();
  const [city, setCity] = useState(null);
  const [categories, setCategories] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { count, selectedDestinations } = useJourney();

  // Load City, Categories, and Destinations
  useEffect(() => {
    const fetchCityData = async () => {
      setLoading(true);
      try {
        const [cityRes, catRes, destRes] = await Promise.all([
          api.get(`/cities/${slug}`),
          api.get('/categories'),
          api.get(`/destinations?city=${slug}&limit=100`)
        ]);

        setCity(cityRes.data.data);
        setCategories(catRes.data.data || []);
        setDestinations(destRes.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error('Failed to load city exploration data:', err);
        setError(`Unable to load destination records for '${slug}'.`);
        setLoading(false);
      }
    };

    fetchCityData();
  }, [slug]);

  // Compute category counts for pills
  const categoryCounts = useMemo(() => {
    const counts = { all: destinations.length };
    destinations.forEach((d) => {
      const cSlug = d.category?.slug;
      if (cSlug) {
        counts[cSlug] = (counts[cSlug] || 0) + 1;
      }
    });
    return counts;
  }, [destinations]);

  // Filtered destinations list
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchCategory =
        selectedCategory === 'all' ||
        dest.category?.slug === selectedCategory ||
        dest.category?._id === selectedCategory;

      const matchSearch =
        !searchQuery ||
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchCategory && matchSearch;
    });
  }, [destinations, selectedCategory, searchQuery]);

  const handleCardClick = (dest) => {
    setSelectedDestination(dest);
  };

  if (loading) {
    return (
      <div className="city-page-loading">
        <Compass className="spinning-compass" size={40} />
        <p>Initializing Split-Screen Urban Cartography & Verified Destinations...</p>
      </div>
    );
  }

  if (error || !city) {
    return (
      <div className="city-page-error">
        <h2>City Exploration Unavailable</h2>
        <p>{error || 'The requested city could not be found.'}</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={16} />
          <span>Return to Explorer</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="city-split-screen-layout">
      {/* ========================================================
          LEFT SECTION: EDITORIAL TRAVEL STORY & CATEGORY CURATION
          ======================================================== */}
      <section className="city-editorial-panel">
        {/* Back Link */}
        <div className="city-panel-nav">
          <Link
            to={city.state?.slug ? `/state/${city.state.slug}` : '/'}
            className="city-back-link"
          >
            <ArrowLeft size={15} />
            <span>
              {city.state?.name ? `Back to ${city.state.name}` : 'Back to Explorer'}
            </span>
          </Link>

          <span className="badge badge-terracotta">
            <Sparkles size={11} />
            <span>Live Cartographic Exploration</span>
          </span>
        </div>

        {/* Large Cinematic Hero Media */}
        <div className="city-cinematic-hero">
          <img
            src={city.heroImage}
            alt={city.name}
            className="city-cinematic-img"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div className="city-hero-gradient-overlay">
            <span className="city-state-badge">
              {city.state?.name || 'Bharat'} Region
            </span>
            <h1 className="city-title">{city.name}</h1>
            <p className="city-tagline">{city.tagline}</p>
          </div>
        </div>

        {/* Short Editorial Overview */}
        <div className="city-narrative-summary">
          <p className="city-overview-text">{city.overview}</p>
        </div>

        {/* Search Bar within City */}
        <div className="city-search-row">
          <div className="city-search-input-wrap">
            <Search size={15} className="city-search-icon" />
            <input
              type="text"
              placeholder={`Search places in ${city.name} (e.g. Biryani, Ghat, Museum)...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="city-search-clear"
                onClick={() => setSearchQuery('')}
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation Pills */}
        <div className="city-category-nav">
          <div className="category-scroll-container">
            {/* All Places Pill */}
            <button
              className={`category-nav-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              <Compass size={14} />
              <span>All Places</span>
              <span className="pill-counter">{categoryCounts.all || 0}</span>
            </button>

            {/* Individual Categories */}
            {categories.map((cat) => {
              const IconComp = getCategoryIcon(cat.icon);
              const count = categoryCounts[cat.slug] || 0;
              const isSelected = selectedCategory === cat.slug;

              return (
                <button
                  key={cat._id || cat.slug}
                  className={`category-nav-pill ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.slug)}
                >
                  <IconComp size={14} />
                  <span>{cat.name}</span>
                  {count > 0 && <span className="pill-counter">{count}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destination List Header */}
        <div className="dest-list-header">
          <div className="dest-list-title-group">
            <h3>
              {selectedCategory === 'all'
                ? 'All City Destinations'
                : categories.find((c) => c.slug === selectedCategory)?.name || 'Filtered Places'}
            </h3>
            <span className="dest-count-text">
              Showing {filteredDestinations.length} verified{' '}
              {filteredDestinations.length === 1 ? 'location' : 'locations'}
            </span>
          </div>
        </div>

        {/* Destination Cards List */}
        <div className="city-destinations-feed">
          {filteredDestinations.length === 0 ? (
            <div className="dest-empty-feed">
              <Compass size={32} />
              <p>No verified destinations matched the selected filter or search.</p>
              <button
                className="btn-secondary"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredDestinations.map((dest) => (
              <DestinationCard
                key={dest._id || dest.id}
                destination={dest}
                isSelectedOnMap={
                  selectedDestination &&
                  (selectedDestination._id === dest._id ||
                    selectedDestination.id === dest.id)
                }
                onCardClick={handleCardClick}
              />
            ))
          )}
        </div>
      </section>

      {/* ========================================================
          RIGHT SECTION: HIGH-RESOLUTION INTERACTIVE CITY MAP
          ======================================================== */}
      <section className="city-map-panel">
        <CityMap
          city={city}
          destinations={filteredDestinations}
          selectedDestination={selectedDestination}
          onSelectDestination={(dest) => setSelectedDestination(dest)}
        />
      </section>
    </div>
  );
};

export default CityPage;
