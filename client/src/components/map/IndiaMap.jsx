import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import { Search, Compass, Sparkles, Navigation, Layers } from 'lucide-react';
import StateHoverCard from './StateHoverCard';
import './IndiaMap.css';

// Regional bounding boxes for smooth map flight
const REGION_BOUNDS = {
  all: [
    [7.5, 68.0],
    [37.2, 97.5]
  ],
  Northern: [
    [26.5, 73.0],
    [37.0, 81.5]
  ],
  Southern: [
    [8.0, 74.0],
    [19.5, 84.5]
  ],
  Eastern: [
    [19.0, 83.0],
    [27.5, 90.0]
  ],
  Western: [
    [15.0, 68.5],
    [30.5, 78.5]
  ],
  Central: [
    [17.5, 76.0],
    [26.8, 84.5]
  ],
  'North-East': [
    [21.8, 89.5],
    [29.5, 97.5]
  ]
};

// Map controller component for smooth animated flight
function MapController({ selectedRegion }) {
  const map = useMap();

  useEffect(() => {
    const bounds = REGION_BOUNDS[selectedRegion] || REGION_BOUNDS.all;
    map.flyToBounds(bounds, {
      duration: 1.2,
      easeLinearity: 0.25,
      padding: [30, 30]
    });
  }, [selectedRegion, map]);

  return null;
}

const IndiaMap = ({ statesData = [] }) => {
  const navigate = useNavigate();
  const [geoData, setGeoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredState, setHoveredState] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeLayer, setActiveLayer] = useState(null);
  const mapContainerRef = useRef(null);

  // Map state metadata by slug for rapid O(1) lookup
  const stateMetaMap = useMemo(() => {
    const map = new Map();
    statesData.forEach((st) => {
      map.set(st.slug, st);
    });
    return map;
  }, [statesData]);

  // Load India GeoJSON
  useEffect(() => {
    fetch('/data/india-states.geojson')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load GeoJSON');
        return res.json();
      })
      .then((data) => {
        setGeoData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('GeoJSON load error:', err);
        setLoading(false);
      });
  }, []);

  // Update mouse position for floating hover card
  const handleMouseMove = (e) => {
    if (mapContainerRef.current) {
      const rect = mapContainerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  // State polygon styling
  const styleFeature = (feature) => {
    const slug = feature.properties.slug;
    const meta = stateMetaMap.get(slug);
    const isRegionMatch =
      selectedRegion === 'all' ||
      meta?.region === selectedRegion ||
      feature.properties.region === selectedRegion;

    const isSearchMatch =
      searchQuery &&
      (feature.properties.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meta?.capital?.toLowerCase().includes(searchQuery.toLowerCase()));

    // Balanced luxury palette for all 36 States & UTs
    let fillColor = '#F4EDE2'; // Warm parchment
    let fillOpacity = 0.85;
    let weight = 1.1;
    let color = '#998A73'; // Refined muted espresso border

    if (!isRegionMatch) {
      fillOpacity = 0.3;
      fillColor = '#F9F6F0';
      color = '#D6CCBA';
      weight = 0.8;
    }

    if (isSearchMatch) {
      fillColor = '#FFBE0B';
      fillOpacity = 0.95;
      weight = 2.4;
      color = '#2A2312';
    }

    return {
      fillColor,
      weight,
      opacity: 1,
      color,
      fillOpacity,
      dashArray: ''
    };
  };

  // Layer interaction handlers
  const onEachFeature = (feature, layer) => {
    const slug = feature.properties.slug;
    const meta = stateMetaMap.get(slug);

    layer.on({
      mouseover: (e) => {
        const l = e.target;
        l.setStyle({
          weight: 2.5,
          color: '#2A2312',
          fillColor: '#FFBE0B',
          fillOpacity: 0.75
        });
        l.bringToFront();
        setHoveredState({
          geoFeature: feature,
          stateData: meta
        });
        setActiveLayer(l);
      },
      mouseout: (e) => {
        const l = e.target;
        l.setStyle(styleFeature(feature));
        setHoveredState(null);
        setActiveLayer(null);
      },
      click: () => {
        if (slug) {
          navigate(`/state/${slug}`);
        }
      }
    });
  };

  const regionsList = [
    { id: 'all', label: 'All India' },
    { id: 'Northern', label: 'North' },
    { id: 'Southern', label: 'South' },
    { id: 'Eastern', label: 'East' },
    { id: 'Western', label: 'West' },
    { id: 'Central', label: 'Central' },
    { id: 'North-East', label: 'North-East' }
  ];

  return (
    <div className="india-map-wrapper">
      {/* Map Control Bar: Search & Region Filters */}
      <div className="map-toolbar">
        {/* Search */}
        <div className="map-search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search state, union territory, or capital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear-btn" onClick={() => setSearchQuery('')}>
              ×
            </button>
          )}
        </div>

        {/* Region Pills */}
        <div className="region-pills-group">
          {regionsList.map((reg) => (
            <button
              key={reg.id}
              className={`region-pill ${selectedRegion === reg.id ? 'active' : ''}`}
              onClick={() => setSelectedRegion(reg.id)}
            >
              {reg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Canvas Container */}
      <div
        className="map-canvas-container"
        ref={mapContainerRef}
        onMouseMove={handleMouseMove}
      >
        {loading ? (
          <div className="map-loading-overlay">
            <Compass className="spinning-compass" size={36} />
            <p>Rendering National Cartography & Boundaries...</p>
          </div>
        ) : (
          <MapContainer
            center={[22.8, 80.5]}
            zoom={4.8}
            minZoom={4.2}
            maxZoom={8}
            zoomControl={false}
            scrollWheelZoom={false}
            maxBounds={[
              [5.0, 65.0],
              [38.5, 100.0]
            ]}
            className="india-leaflet-map"
          >
            {/* Watermark-Free Reliable Basemap (Esri Gray Canvas or Geoapify) */}
            <TileLayer
              attribution='&copy; Esri &copy; OpenStreetMap contributors'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
            />

            {/* Programmatic Region Viewport Flight */}
            <MapController selectedRegion={selectedRegion} />

            {/* India States GeoJSON Polygons */}
            {geoData && (
              <GeoJSON
                data={geoData}
                style={styleFeature}
                onEachFeature={onEachFeature}
              />
            )}
          </MapContainer>
        )}

        {/* Interactive Hover Card (Follows cursor smoothly) */}
        {hoveredState && (
          <StateHoverCard
            stateData={hoveredState.stateData}
            geoFeature={hoveredState.geoFeature}
            position={mousePos}
          />
        )}

        {/* Map Legend Overlay */}
        <div className="map-legend">
          <div className="legend-item">
            <span className="legend-swatch featured-swatch"></span>
            <span>Indian State / UT</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch hover-swatch"></span>
            <span>Active Selection</span>
          </div>
        </div>

        {/* Map Help Hint */}
        <div className="map-hint">
          <Navigation size={13} />
          <span>Click any state or Union Territory to explore its cultural heritage and cities</span>
        </div>
      </div>
    </div>
  );
};

export default IndiaMap;

