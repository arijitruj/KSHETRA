import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Layers } from 'lucide-react';
import DestinationCard from '../destination/DestinationCard';
import './CityMap.css';

// Category color mappings
const CATEGORY_COLORS = {
  'heritage-architecture': '#FFBE0B',
  'temples-religious': '#d97724',
  'culture-traditions': '#7b3f61',
  'museums-art': '#2a5298',
  'restaurants-food': '#9c2738',
  'street-food': '#e65100',
  'shopping-bazaars': '#b8860b',
  'nature-parks': '#2e7d32',
  'hidden-gems': '#00796b'
};

// Custom SVG Pin Generator using Leaflet divIcon
const createCustomPinIcon = (categorySlug, isSelected = false) => {
  const color = CATEGORY_COLORS[categorySlug] || '#FFBE0B';
  const size = isSelected ? 42 : 34;

  const html = `
    <div class="custom-leaflet-pin ${isSelected ? 'pin-selected' : ''}" style="--pin-color: ${color};">
      <div class="pin-head">
        <div class="pin-inner-dot"></div>
      </div>
      <div class="pin-tail"></div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-pin-wrapper',
    html: html,
    iconSize: [size, size + 10],
    iconAnchor: [size / 2, size + 10],
    popupAnchor: [0, -(size + 12)]
  });
};

// Map View Controller for city pan, destination fly-to, and container size invalidation
function CityMapController({ city, selectedDestination }) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);
    return () => clearTimeout(timer);
  }, [map]);

  useEffect(() => {
    if (selectedDestination && selectedDestination.location?.coordinates) {
      const [lng, lat] = selectedDestination.location.coordinates;
      map.flyTo([lat, lng], 15, {
        duration: 1.0,
        easeLinearity: 0.25
      });
    }
  }, [selectedDestination, map]);

  return null;
}

const CityMap = ({
  city,
  destinations = [],
  selectedDestination,
  onSelectDestination
}) => {
  const markerRefs = useRef(new Map());
  const [activeLayer, setActiveLayer] = useState('osm'); // 'osm' | 'esriLight' | 'esriSat' | 'googleRoad'
  const [layerDropdownOpen, setLayerDropdownOpen] = useState(false);

  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const geoapifyKey = import.meta.env.VITE_GEOAPIFY_API_KEY || '';

  // Tile layer configurations (Clean, watermark-free basemaps)
  const TILE_CONFIGS = {
    osm: {
      name: 'OpenStreetMap',
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    },
    esriLight: {
      name: 'Light Canvas (Esri)',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri &copy; OpenStreetMap'
    },
    esriSat: {
      name: 'Satellite (Esri)',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '&copy; Esri, Maxar, Earthstar'
    },
    googleRoad: {
      name: 'Google Roadmap',
      url: googleApiKey
        ? `https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&key=${googleApiKey}`
        : 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      attribution: '&copy; Google Maps'
    },
    googleSat: {
      name: 'Google Satellite',
      url: googleApiKey
        ? `https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&key=${googleApiKey}`
        : 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
      attribution: '&copy; Google Maps'
    }
  };

  const currentTile = TILE_CONFIGS[activeLayer] || TILE_CONFIGS.osm;

  // Default coordinates from city (Kolkata: 22.5726, 88.3639)
  const centerLat = city?.coordinates?.latitude || 22.5726;
  const centerLng = city?.coordinates?.longitude || 88.3639;
  const zoomLevel = city?.coordinates?.defaultZoom || 13;

  useEffect(() => {
    if (selectedDestination) {
      const id = selectedDestination._id || selectedDestination.id;
      const marker = markerRefs.current.get(id);
      if (marker) {
        marker.openPopup();
      }
    }
  }, [selectedDestination]);

  return (
    <div className="city-map-container">
      {/* Tile Layer Selector */}
      <div className="map-layer-selector">
        <button
          className="layer-toggle-btn"
          onClick={() => setLayerDropdownOpen(!layerDropdownOpen)}
          title="Switch map basemap layer"
        >
          <Layers size={14} />
          <span>{currentTile.name}</span>
        </button>

        {layerDropdownOpen && (
          <div className="layer-dropdown-menu">
            <span className="dropdown-title">Select Basemap</span>
            {Object.entries(TILE_CONFIGS).map(([key, cfg]) => (
              <button
                key={key}
                className={`layer-option-btn ${activeLayer === key ? 'active' : ''}`}
                onClick={() => {
                  setActiveLayer(key);
                  setLayerDropdownOpen(false);
                }}
              >
                <span>{cfg.name}</span>
                {key.startsWith('google') && !googleApiKey && (
                  <span className="key-hint-pill">Public</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <MapContainer
        center={[centerLat, centerLng]}
        zoom={zoomLevel}
        minZoom={11}
        maxZoom={19}
        zoomControl={true}
        className="city-leaflet-map"
      >
        <TileLayer
          key={activeLayer}
          attribution={currentTile.attribution}
          url={currentTile.url}
          maxZoom={19}
        />

        <CityMapController
          city={city}
          selectedDestination={selectedDestination}
        />

        {/* Destination Markers */}
        {destinations.map((dest) => {
          if (!dest.location?.coordinates) return null;
          const [lng, lat] = dest.location.coordinates;
          const isSelected =
            selectedDestination &&
            (selectedDestination._id === dest._id ||
              selectedDestination.id === dest.id);

          const categorySlug = dest.category?.slug || 'heritage-architecture';
          const icon = createCustomPinIcon(categorySlug, isSelected);

          return (
            <Marker
              key={dest._id || dest.id}
              position={[lat, lng]}
              icon={icon}
              ref={(ref) => {
                if (ref) {
                  markerRefs.current.set(dest._id || dest.id, ref);
                } else {
                  markerRefs.current.delete(dest._id || dest.id);
                }
              }}
              eventHandlers={{
                click: () => {
                  if (onSelectDestination) {
                    onSelectDestination(dest);
                  }
                }
              }}
            >
              <Popup className="city-destination-popup" closeButton={true}>
                <DestinationCard
                  destination={dest}
                  isCompact={true}
                  isSelectedOnMap={true}
                />
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating Map Overlay: Showing count */}
      <div className="city-map-stats-pill">
        <span>Displaying <strong>{destinations.length}</strong> markers</span>
      </div>
    </div>
  );
};

export default CityMap;
