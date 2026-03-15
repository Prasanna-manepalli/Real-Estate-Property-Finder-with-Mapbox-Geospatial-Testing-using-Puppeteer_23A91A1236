import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import propertiesData from '../data/properties.json';
import FiltersPanel from '../components/FiltersPanel.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import MapContainer from '../components/MapContainer.jsx';
import { haversineDistance, isPointInPolygon } from '../utils/geo.js';

function loadSavedSearches() {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem('savedSearches');
  return raw ? JSON.parse(raw) : [];
}

function PropertiesPage() {
  const [allProperties] = useState(propertiesData);
  const [filteredProperties, setFilteredProperties] = useState(propertiesData);
  const [locationQuery, setLocationQuery] = useState('');
  const [autocompleteSuggestions, setAutocompleteSuggestions] = useState([]);
  const [radius, setRadius] = useState(10);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [mapCenter, setMapCenter] = useState([-122.4194, 37.7749]);
  const [boundary, setBoundary] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const [view, setView] = useState('map-list');

  const reactLocation = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(reactLocation.search);
    const savedId = params.get('savedSearchId');
    if (savedId) {
      const searches = loadSavedSearches();
      const found = searches.find((s) => String(s.id) === String(savedId));
      if (found) {
        setLocationQuery(found.locationQuery || '');
        setRadius(found.radius || 10);
        setPriceMin(found.priceMin || '');
        setPriceMax(found.priceMax || '');
        setBedrooms(found.bedrooms || '');
        if (found.mapCenter) setMapCenter(found.mapCenter);
        applyFilters(
          allProperties,
          found.mapCenter || mapCenter,
          found.radius || radius,
          found.priceMin,
          found.priceMax,
          found.bedrooms,
          boundary
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyFilters = (
    list = allProperties,
    center = mapCenter,
    radiusValue = radius,
    minPriceValue = priceMin,
    maxPriceValue = priceMax,
    bedroomsValue = bedrooms,
    boundaryValue = boundary
  ) => {
    let result = [...list];

    if (minPriceValue) {
      result = result.filter((p) => p.price >= Number(minPriceValue));
    }
    if (maxPriceValue) {
      result = result.filter((p) => p.price <= Number(maxPriceValue));
    }
    if (bedroomsValue) {
      result = result.filter((p) => p.bedrooms >= Number(bedroomsValue));
    }

    if (center && radiusValue) {
      result = result.filter((p) => {
        const d = haversineDistance(center[1], center[0], p.latitude, p.longitude);
        return d <= radiusValue;
      });
    }

    if (boundaryValue && boundaryValue.length) {
      result = result.filter((p) =>
        isPointInPolygon([p.longitude, p.latitude], boundaryValue)
      );
    }

    setFilteredProperties(result);
  };

  const handleApplyFiltersClick = () => {
    applyFilters();
  };

  const handleBoundaryChange = (coords) => {
    setBoundary(coords);
    applyFilters(allProperties, mapCenter, radius, priceMin, priceMax, bedrooms, coords);
  };

  const handleClearBoundary = () => {
    setBoundary(null);
    applyFilters(allProperties, mapCenter, radius, priceMin, priceMax, bedrooms, null);
  };

  const handleMarkerClick = (id) => {
    setHighlightedId(id);
    const el = document.querySelector(`[data-testid="property-card-${id}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSaveProperty = () => {
    // For now, no-op; spec only requires button & test id.
  };

  const handleSaveSearch = () => {
    const existing = loadSavedSearches();
    const id = existing.length ? existing[existing.length - 1].id + 1 : 1;
    const newSearch = {
      id,
      locationQuery,
      radius,
      priceMin,
      priceMax,
      bedrooms,
      mapCenter
    };
    window.localStorage.setItem(
      'savedSearches',
      JSON.stringify([...existing, newSearch])
    );
  };

  useEffect(() => {
    if (!locationQuery) {
      setAutocompleteSuggestions([]);
      return;
    }

    const controller = new AbortController();

    const fetchSuggestions = async () => {
      try {
        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          locationQuery
        )}.json?access_token=${import.meta.env.VITE_MAPBOX_ACCESS_TOKEN}`;
        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();
        const feats = (data.features || []).slice(0, 5);
        setAutocompleteSuggestions(
          feats.map((f, index) => ({
            id: index,
            label: f.place_name,
            center: f.center
          }))
        );
      } catch (e) {
        if (e.name !== 'AbortError') {
          // ignore for now
        }
      }
    };

    fetchSuggestions();

    return () => controller.abort();
  }, [locationQuery]);

  const boundaryActive = useMemo(() => !!(boundary && boundary.length), [boundary]);

  return (
    <div data-testid="properties-container" className="properties-layout">
      <section>
        <div data-testid="view-toggle">
          <button type="button" onClick={() => setView('map-list')}>
            Map & List
          </button>
          <button type="button" onClick={() => setView('list-only')}>
            List Only
          </button>
        </div>
        <FiltersPanel
          locationQuery={locationQuery}
          onLocationChange={setLocationQuery}
          radius={radius}
          onRadiusChange={setRadius}
          priceMin={priceMin}
          priceMax={priceMax}
          onPriceMinChange={setPriceMin}
          onPriceMaxChange={setPriceMax}
          bedrooms={bedrooms}
          onBedroomsChange={setBedrooms}
          onApplyFilters={handleApplyFiltersClick}
          resultsCount={filteredProperties.length}
          onDrawBoundary={() => {
            if (window.mapboxDraw && typeof window.mapboxDraw.changeMode === 'function') {
              window.mapboxDraw.changeMode('draw_polygon');
            }
          }}
          onClearBoundary={handleClearBoundary}
        />
        <button
          type="button"
          onClick={handleSaveSearch}
          data-testid="save-search-button"
        >
          Save Search
        </button>
        <ul style={{ listStyle: 'none', padding: 0 }} data-testid="property-list" className="property-list">
          {filteredProperties.map((p) => (
            <li key={p.id}>
              <PropertyCard
                property={p}
                isHighlighted={highlightedId === p.id}
                onSave={handleSaveProperty}
              />
            </li>
          ))}
        </ul>
      </section>
      {view === 'map-list' && (
        <section>
          <MapContainer
            properties={filteredProperties}
            center={mapCenter}
            onCenterChange={setMapCenter}
            onMarkerClick={handleMarkerClick}
            onBoundaryChange={handleBoundaryChange}
            onMapLoaded={() => {}}
            boundaryActive={boundaryActive}
          />
          {autocompleteSuggestions.length > 0 && (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {autocompleteSuggestions.map((s, index) => (
                <li key={s.id}>
                  <button
                    type="button"
                    data-testid={`autocomplete-suggestion-${index}`}
                    onClick={() => {
                      setMapCenter(s.center);
                      setAutocompleteSuggestions([]);
                    }}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}

export default PropertiesPage;
