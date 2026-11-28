import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Palette,
  Utensils,
  Landmark,
  Music,
  ArrowRight,
  BookOpen,
  Compass,
  Layers
} from 'lucide-react';
import api from '../services/api';
import './CulturePage.css';

const ICON_MAP = {
  Landmark: Landmark,
  Utensils: Utensils,
  Palette: Palette,
  Music: Music
};

const CulturePage = () => {
  const [themes, setThemes] = useState([]);
  const [activeTheme, setActiveTheme] = useState('architectural-evolution');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCulture = async () => {
      try {
        const res = await api.get('/culture');
        setThemes(res.data.data || []);
        if (res.data.data && res.data.data.length > 0) {
          setActiveTheme(res.data.data[0].slug);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to load cultural matrix:', err);
        setLoading(false);
      }
    };
    fetchCulture();
  }, []);

  const currentThemeData = themes.find((t) => t.slug === activeTheme) || themes[0];

  return (
    <div className="culture-page-container">
      {/* Header Banner */}
      <section className="culture-hero">
        <div className="culture-badge-row">
          <span className="badge badge-terracotta">
            <Sparkles size={13} />
            Comparative Civilisational Matrix
          </span>
          <span className="badge badge-gold">Pan-India Cultural Synthesis</span>
        </div>
        <h1 className="culture-headline">
          The Cultural Threads of Bharat
        </h1>
        <p className="culture-subhead">
          Explore how philosophical, architectural, culinary, and artisanal traditions evolved
          across diverse Indian regions—from the Gangetic plains to the Thar Desert and Malabar Coast.
        </p>

        {/* Theme Tabs */}
        <div className="culture-tabs-bar">
          {themes.map((theme) => {
            const IconComponent = ICON_MAP[theme.icon] || BookOpen;
            const isActive = activeTheme === theme.slug;
            return (
              <button
                key={theme.slug}
                className={`culture-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTheme(theme.slug)}
              >
                <IconComponent size={16} />
                <span>{theme.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Theme Matrix Content */}
      {loading ? (
        <div className="culture-loading">
          <Compass className="spinning-compass" size={36} />
          <p>Curating Comparative Civilisational Records...</p>
        </div>
      ) : currentThemeData ? (
        <section className="theme-showcase-section">
          <div className="theme-overview-card">
            <div className="theme-overview-text">
              <span className="badge badge-slate">Theme Overview</span>
              <h2>{currentThemeData.title}</h2>
              <p>{currentThemeData.overview}</p>
            </div>
          </div>

          {/* Regional Comparative Columns */}
          <div className="regional-matrix-grid">
            {currentThemeData.regions?.map((reg, idx) => (
              <div key={idx} className="region-matrix-card">
                <div className="region-card-header">
                  <span className="region-card-tag">{reg.stateName}</span>
                  <h3 className="region-paradigm-title">{reg.paradigm}</h3>
                </div>

                <div className="region-key-features">
                  <span className="feature-label">Key Characteristics:</span>
                  <ul>
                    {reg.keyFeatures?.map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>

                {reg.notableExamples && (
                  <div className="region-examples">
                    <span className="feature-label">Exemplars & Living Heritage:</span>
                    <div className="example-tags">
                      {reg.notableExamples.map((ex, eIdx) => (
                        <span key={eIdx} className="example-tag">
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Bottom CTA to India Map */}
      <section className="culture-bottom-cta">
        <div className="cta-inner">
          <h2>Ready to Explore These Regions on the Map?</h2>
          <p>Navigate directly to individual states and cities to trace these cultural traditions in person.</p>
          <Link to="/" className="btn-primary">
            <span>Explore National Cartography</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CulturePage;

