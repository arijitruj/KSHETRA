/**
 * Map styles configuration for Kshetra
 * Watermark-free, zero-key reliable basemaps:
 * - Esri World Light Gray Canvas (Neutral, luxury editorial)
 * - OpenStreetMap Standard (Worldwide, community-driven)
 * - Esri World Imagery (High-resolution satellite)
 * - Geoapify (if VITE_GEOAPIFY_API_KEY provided)
 */

const GEOAPIFY_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY || '';

export const MAP_STYLES = {
  // Free, watermark-free vector & raster basemaps
  esriLight: {
    name: 'Esri Light Canvas',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri &copy; OpenStreetMap contributors'
  },
  osm: {
    name: 'OpenStreetMap',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; OpenStreetMap contributors'
  },
  satellite: {
    name: 'Satellite Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; Esri, Maxar, Earthstar'
  },

  // Geoapify Vector & Raster styles (if user has set key)
  geoapifyBright: GEOAPIFY_KEY
    ? `https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_KEY}`
    : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
};

export function getDefaultTileUrl() {
  if (GEOAPIFY_KEY && GEOAPIFY_KEY.trim() !== '') {
    return `https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_KEY.trim()}`;
  }
  return MAP_STYLES.esriLight.url;
}
