import React from 'react';
import {
  Clock,
  MapPin,
  Tag,
  Plus,
  Check,
  Star,
  Info,
  DollarSign,
  ExternalLink
} from 'lucide-react';
import { useJourney } from '../../context/JourneyContext';
import './DestinationCard.css';

const DestinationCard = ({
  destination,
  isCompact = false,
  isSelectedOnMap = false,
  onCardClick
}) => {
  const { isSelected, toggleDestination } = useJourney();

  if (!destination) return null;

  const destId = destination._id || destination.id;
  const inJourney = isSelected(destId);

  // Extract coordinates for Google Maps navigation link
  const coords = destination.location?.coordinates || destination.coordinates;
  const [lng, lat] = coords && coords.length === 2 ? coords : [null, null];
  const googleMapsUrl =
    lat && lng
      ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          destination.name + ' ' + (destination.address || '')
        )}`;

  const handleToggle = (e) => {
    e.stopPropagation();
    toggleDestination(destination);
  };

  return (
    <div
      className={`destination-card ${isCompact ? 'compact' : ''} ${
        isSelectedOnMap ? 'active-on-map' : ''
      }`}
      onClick={() => onCardClick && onCardClick(destination)}
    >
      {/* Media Thumbnail */}
      <div className="dest-media-container">
        <img
          src={destination.heroImage}
          alt={destination.name}
          className="dest-media-img"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80';
          }}
        />
        <div className="dest-media-badges">
          {destination.category && (
            <span className="dest-category-tag">
              {destination.category.name}
            </span>
          )}
          {destination.rating && (
            <span className="dest-rating-tag">
              <Star size={11} fill="#ffffff" color="#ffffff" />
              <span>{destination.rating}</span>
            </span>
          )}
        </div>
      </div>

      {/* Body Details */}
      <div className="dest-body">
        <div className="dest-header-row">
          <h4 className="dest-title">{destination.name}</h4>
          {destination.isVerified && (
            <span className="verified-pill" title="Verified Historical & Cultural Location">
              Verified
            </span>
          )}
        </div>

        {/* Specialty / Highlight */}
        <p className="dest-specialty">{destination.specialty}</p>

        {/* Address */}
        {!isCompact && destination.address && (
          <div className="dest-address-row">
            <MapPin size={13} className="meta-icon" />
            <span className="dest-address-text">{destination.address}</span>
          </div>
        )}

        {/* Meta Stats Row: Price & Timing */}
        <div className="dest-meta-grid">
          {destination.recommendedDuration && (
            <div className="meta-item">
              <Clock size={12} className="meta-icon" />
              <span>{destination.recommendedDuration} mins visit</span>
            </div>
          )}
          {destination.priceRange && (
            <div className="meta-item">
              <span className="currency-symbol">₹</span>
              <span>{destination.priceRange}</span>
            </div>
          )}
        </div>

        {/* Verified Hours */}
        {!isCompact && destination.openingHours && (
          <div className="dest-hours-badge">
            <Info size={11} />
            <span>{destination.openingHours}</span>
          </div>
        )}

        {/* Action Button: Add to Journey & Google Maps Link */}
        <div className="dest-action-bar">
          <button
            type="button"
            className={`journey-toggle-btn ${inJourney ? 'added' : ''}`}
            onClick={handleToggle}
          >
            {inJourney ? (
              <>
                <Check size={14} />
                <span>In My Journey</span>
              </>
            ) : (
              <>
                <Plus size={14} />
                <span>Add to My Journey</span>
              </>
            )}
          </button>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dest-gmaps-btn"
            title="Open destination in Google Maps"
            onClick={(e) => e.stopPropagation()}
          >
            <MapPin size={14} />
            <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
