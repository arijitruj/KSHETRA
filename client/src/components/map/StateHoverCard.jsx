import React from 'react';
import { MapPin, ArrowRight, Sparkles } from 'lucide-react';
import './IndiaMap.css';

const StateHoverCard = ({ stateData, geoFeature, position }) => {
  if (!geoFeature && !stateData) return null;

  const name = stateData?.name || geoFeature?.properties?.name;
  const region = stateData?.region || geoFeature?.properties?.region;
  const type = stateData?.type || geoFeature?.properties?.type || 'State';
  const capital = stateData?.capital;
  const tagline = stateData?.tagline;
  const heroImage = stateData?.heroImage;
  const isFeatured = stateData?.isFeatured;

  return (
    <div
      className="state-hover-card"
      style={{
        left: position ? `${position.x + 20}px` : 'auto',
        top: position ? `${position.y - 40}px` : 'auto'
      }}
    >
      {heroImage && (
        <div className="hover-card-media">
          <img
            src={heroImage}
            alt={name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <span className="hover-card-featured-badge">
            <Sparkles size={11} />
            <span>Interactive Guide</span>
          </span>
        </div>
      )}

      <div className="hover-card-body">
        <div className="hover-card-header">
          <div>
            <span className="hover-card-region">
              {region ? `${region} India • ` : ''}
              {type === 'state' ? 'State' : 'Union Territory'}
            </span>
            <h4 className="hover-card-title">{name}</h4>
          </div>
          {stateData?.abbr && (
            <span className="hover-card-abbr">{stateData.abbr}</span>
          )}
        </div>

        {capital && (
          <div className="hover-card-meta">
            <MapPin size={13} />
            <span>Capital: <strong>{capital}</strong></span>
          </div>
        )}

        {tagline && (
          <p className="hover-card-tagline">{tagline}</p>
        )}

        <div className="hover-card-footer">
          <span>Click to explore</span>
          <ArrowRight size={13} />
        </div>
      </div>
    </div>
  );
};

export default StateHoverCard;

