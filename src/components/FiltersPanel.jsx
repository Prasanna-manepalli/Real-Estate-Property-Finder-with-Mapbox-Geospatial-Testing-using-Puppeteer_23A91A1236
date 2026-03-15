import React from 'react';

function FiltersPanel({
  locationQuery,
  onLocationChange,
  radius,
  onRadiusChange,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
  bedrooms,
  onBedroomsChange,
  onApplyFilters,
  resultsCount,
  onDrawBoundary,
  onClearBoundary
}) {
  return (
    <div className="filters-panel">
      <input
        type="text"
        placeholder="Search location"
        value={locationQuery}
        onChange={(e) => onLocationChange(e.target.value)}
        data-testid="location-autocomplete"
      />
      <input
        type="range"
        min="1"
        max="50"
        value={radius}
        onChange={(e) => onRadiusChange(Number(e.target.value))}
        data-testid="search-radius-slider"
      />
      <input
        type="number"
        placeholder="Min price"
        value={priceMin}
        onChange={(e) => onPriceMinChange(e.target.value)}
        data-testid="price-min-input"
      />
      <input
        type="number"
        placeholder="Max price"
        value={priceMax}
        onChange={(e) => onPriceMaxChange(e.target.value)}
        data-testid="price-max-input"
      />
      <select
        value={bedrooms}
        onChange={(e) => onBedroomsChange(e.target.value)}
        data-testid="bedrooms-select"
      >
        <option value="">Any beds</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
        <option value="4">4+</option>
      </select>
      <button
        type="button"
        onClick={onDrawBoundary}
        data-testid="draw-boundary-button"
      >
        Draw Boundary
      </button>
      <button type="button" onClick={onClearBoundary} data-testid="clear-boundary-button">
        Clear Boundary
      </button>
      <button
        type="button"
        onClick={onApplyFilters}
        data-testid="apply-filters-button"
      >
        Apply Filters
      </button>
      <span data-testid="results-count">{resultsCount} results</span>
    </div>
  );
}

export default FiltersPanel;
