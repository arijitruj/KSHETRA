import React from 'react';
import { X, Cpu, GitBranch, Route, CheckCircle2, ShieldAlert } from 'lucide-react';
import './AlgorithmExplainerModal.css';

const AlgorithmExplainerModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="explainer-overlay" onClick={onClose}>
      <div className="explainer-modal" onClick={(e) => e.stopPropagation()}>
        <button className="explainer-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="explainer-header">
          <span className="badge badge-gold">
            <Cpu size={12} />
            Viva Theoretical Architecture
          </span>
          <h3 className="explainer-title">How Kshetra Optimises Travel Routes</h3>
          <p className="explainer-subtitle">
            An algorithmic explanation of the Traveling Salesperson Problem (TSP) solver implemented in JavaScript.
          </p>
        </div>

        <div className="explainer-content">
          {/* Section 1: The Problem Formulation */}
          <div className="explainer-card">
            <div className="explainer-card-header">
              <span className="step-badge">1</span>
              <h4>Problem Formulation: The Traveling Salesperson Problem</h4>
            </div>
            <p>
              When a traveler selects N destinations across historic cities in India (e.g. Red Fort in Delhi, Amber Palace in Jaipur, Victoria Memorial in Kolkata, Gateway of India in Mumbai), visiting them in random order results in severe backtracking and wasted travel time. Finding the shortest path visiting all N places is a classic <strong>Traveling Salesperson Problem (TSP)</strong>.
            </p>
            <p className="math-note">
              Since TSP is <strong>NP-hard</strong>, an exhaustive brute-force search requires evaluating (N-1)! permutations. For N=10, that is 362,880 routes; for N=15, over 43 billion routes!
            </p>
          </div>

          {/* Section 2: Phase 1 Nearest Neighbor Heuristic */}
          <div className="explainer-card">
            <div className="explainer-card-header">
              <span className="step-badge">2</span>
              <h4>Phase 1: Nearest Neighbor Greedy Initialization (O(N²))</h4>
            </div>
            <p>
              Kshetra computes an N × N distance matrix using the <strong>Haversine Formula</strong> (great-circle spherical distance over the Earth's radius R = 6,371 km).
            </p>
            <p>
              Starting from the user’s chosen starting destination, the algorithm iteratively visits the closest unvisited location until all stops are visited. This yields a fast initial tour in polynomial time O(N²).
            </p>
          </div>

          {/* Section 3: Phase 2 2-Opt Local Search */}
          <div className="explainer-card">
            <div className="explainer-card-header">
              <span className="step-badge">3</span>
              <h4>Phase 2: 2-Opt Pairwise Edge-Swap Optimization</h4>
            </div>
            <p>
              The greedy nearest neighbor solution often produces path crossings. Kshetra applies the <strong>2-Opt local search heuristic</strong>:
            </p>
            <ul>
              <li>It examines pairs of non-adjacent route segments (i, k).</li>
              <li>It calculates the cost difference delta = (D[a,c] + D[b,d]) - (D[a,b] + D[c,d]).</li>
              <li>If the delta is negative (delta &lt; 0), reversing the sub-sequence between i and k untangles the crossing and yields a strictly shorter tour.</li>
              <li>The loop repeats until no further 2-opt swaps improve the route (local optimum reached).</li>
            </ul>
          </div>

          {/* Section 4: Road Geometry & Timetable */}
          <div className="explainer-card">
            <div className="explainer-card-header">
              <span className="step-badge">4</span>
              <h4>Phase 3: Road Geometry (OSRM) & Schedule Feasibility</h4>
            </div>
            <p>
              Once the visiting sequence is optimized, the Express backend communicates with the open-source <strong>OSRM (Open Source Routing Machine)</strong> service to retrieve actual turn-by-turn road polyline coordinates and real road driving/walking durations.
            </p>
            <p>
              If OSRM is offline, Kshetra gracefully falls back to mathematical Haversine calculations without crashing. Finally, arrival times, recommended visit durations, and opening hours are reconciled to flag potential closing hour conflicts.
            </p>
          </div>
        </div>

        <div className="explainer-footer">
          <div className="viva-tip">
            <CheckCircle2 size={16} className="tip-icon" />
            <span>
              <strong>Viva Defense Tip:</strong> Emphasize that you chose 2-Opt because it is deterministic, computationally instant for client-server web apps (&lt; 10ms execution), and eliminates crossing routes without needing heavy external solver libraries.
            </span>
          </div>
          <button className="btn-primary explainer-ok-btn" onClick={onClose}>
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmExplainerModal;
