import React from 'react';
import {
  Clock,
  MapPin,
  ChevronUp,
  ChevronDown,
  Trash2,
  Navigation,
  AlertTriangle,
  CheckCircle2,
  Car,
  Footprints
} from 'lucide-react';
import './ItineraryTimeline.css';

// Helper to format minutes from midnight into 12-hour AM/PM string
const formatTime = (totalMinutes) => {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  const displayMins = mins < 10 ? `0${mins}` : mins;
  return `${displayHours}:${displayMins} ${ampm}`;
};

const ItineraryTimeline = ({
  destinations = [],
  legs = [],
  startTimeMinutes = 540, // default 09:00 AM (9 * 60)
  travelMode = 'driving',
  onMoveUp,
  onMoveDown,
  onRemove
}) => {
  if (!destinations || destinations.length === 0) {
    return <div className="timeline-empty">No destinations to display in timetable.</div>;
  }

  // Calculate chronological arrival & departure schedule
  let currentMinute = startTimeMinutes;

  const schedule = destinations.map((dest, index) => {
    const arrivalMin = currentMinute;
    const duration = dest.recommendedDuration || 60;
    const departureMin = arrivalMin + duration;

    // Check opening hours feasibility if verified
    let timeWarning = null;
    if (dest.openingHour !== undefined && dest.closingHour !== undefined) {
      const arrivalHour = (arrivalMin / 60) % 24;
      if (arrivalHour < dest.openingHour) {
        timeWarning = `Arriving before opening (${dest.openingHours})`;
      } else if (arrivalHour >= dest.closingHour) {
        timeWarning = `Arriving after closing (${dest.openingHours})`;
      }
    }

    // Advance time for travel to next stop if leg exists
    let legToNext = null;
    if (index < legs.length) {
      legToNext = legs[index];
      currentMinute = departureMin + (legToNext.travelTimeMin || 10);
    } else {
      currentMinute = departureMin;
    }

    return {
      destination: dest,
      arrivalMin,
      departureMin,
      duration,
      timeWarning,
      legToNext
    };
  });

  return (
    <div className="itinerary-timeline">
      {schedule.map((item, index) => {
        const dest = item.destination;
        const isFirst = index === 0;
        const isLast = index === schedule.length - 1;

        return (
          <React.Fragment key={dest._id || dest.id || index}>
            {/* Destination Stop Card */}
            <div className="timeline-stop-card">
              {/* Sequence Column */}
              <div className="stop-seq-col">
                <div className={`seq-badge ${isFirst ? 'start-badge' : isLast ? 'end-badge' : ''}`}>
                  {index + 1}
                </div>
                {!isLast && <div className="seq-connecting-line"></div>}
              </div>

              {/* Main Stop Content */}
              <div className="stop-card-main">
                <div className="stop-header">
                  <div className="stop-timing-badge">
                    <Clock size={13} />
                    <span>
                      {formatTime(item.arrivalMin)} – {formatTime(item.departureMin)}
                    </span>
                    <span className="timing-duration">({item.duration} mins visit)</span>
                  </div>

                  {/* Manual Reordering & Removal Controls */}
                  <div className="stop-controls">
                    <button
                      className="ctrl-btn"
                      onClick={() => onMoveUp && onMoveUp(index)}
                      disabled={isFirst}
                      title="Move earlier"
                    >
                      <ChevronUp size={15} />
                    </button>
                    <button
                      className="ctrl-btn"
                      onClick={() => onMoveDown && onMoveDown(index)}
                      disabled={isLast}
                      title="Move later"
                    >
                      <ChevronDown size={15} />
                    </button>
                    <button
                      className="ctrl-btn remove-btn"
                      onClick={() => onRemove && onRemove(dest._id || dest.id)}
                      title="Remove from itinerary"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="stop-body">
                  <img src={dest.heroImage} alt={dest.name} className="stop-thumb" />
                  <div className="stop-info">
                    <div className="stop-name-row">
                      <h4 className="stop-name">{dest.name}</h4>
                      <span className="stop-cat-tag">{dest.category?.name || 'Attraction'}</span>
                    </div>
                    <p className="stop-specialty">{dest.specialty}</p>

                    {dest.address && (
                      <div className="stop-address">
                        <MapPin size={12} />
                        <span>{dest.address}</span>
                      </div>
                    )}

                    {item.timeWarning && (
                      <div className="stop-warning-pill">
                        <AlertTriangle size={12} />
                        <span>{item.timeWarning}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Connecting Travel Leg */}
            {!isLast && item.legToNext && (
              <div className="timeline-travel-leg">
                <div className="travel-leg-icon-wrap">
                  {travelMode === 'walking' ? (
                    <Footprints size={14} className="leg-icon" />
                  ) : (
                    <Car size={14} className="leg-icon" />
                  )}
                </div>
                <div className="travel-leg-details">
                  <span className="leg-stats">
                    Travel <strong>{item.legToNext.distanceKm} km</strong> (~{item.legToNext.travelTimeMin} mins by {travelMode})
                  </span>
                  <span className="leg-endpoint">to {schedule[index + 1].destination.name}</span>
                </div>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ItineraryTimeline;

