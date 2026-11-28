import React, { createContext, useContext, useState, useEffect } from 'react';

const JourneyContext = createContext();

export const JourneyProvider = ({ children }) => {
  const [selectedDestinations, setSelectedDestinations] = useState(() => {
    const saved = localStorage.getItem('kshetra_journey');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [activeCity, setActiveCity] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('kshetra_journey', JSON.stringify(selectedDestinations));
  }, [selectedDestinations]);

  // Check if a destination is already selected
  const isSelected = (destId) => {
    return selectedDestinations.some(
      (item) => (item._id || item.id) === destId
    );
  };

  // Add a destination to the journey collection
  const addDestination = (destination) => {
    if (!destination) return;
    const destId = destination._id || destination.id;
    if (!isSelected(destId)) {
      setSelectedDestinations((prev) => [...prev, destination]);
      if (destination.city && !activeCity) {
        setActiveCity(destination.city);
      }
    }
  };

  // Remove a destination from the collection
  const removeDestination = (destId) => {
    setSelectedDestinations((prev) =>
      prev.filter((item) => (item._id || item.id) !== destId)
    );
  };

  // Toggle selection
  const toggleDestination = (destination) => {
    if (!destination) return;
    const destId = destination._id || destination.id;
    if (isSelected(destId)) {
      removeDestination(destId);
    } else {
      addDestination(destination);
    }
  };

  // Clear all selections
  const clearJourney = () => {
    setSelectedDestinations([]);
  };

  // Update order (e.g., when user drags or reorders in route planner)
  const setOrderedDestinations = (newDestinations) => {
    setSelectedDestinations(newDestinations);
  };

  return (
    <JourneyContext.Provider
      value={{
        selectedDestinations,
        count: selectedDestinations.length,
        isSelected,
        addDestination,
        removeDestination,
        toggleDestination,
        clearJourney,
        setOrderedDestinations,
        activeCity,
        setActiveCity
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
};

export const useJourney = () => {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return context;
};

