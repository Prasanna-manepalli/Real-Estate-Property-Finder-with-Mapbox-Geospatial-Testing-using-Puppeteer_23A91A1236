import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxDraw from '@mapbox/mapbox-gl-draw';

mapboxgl.accessToken =
  import.meta.env.VITE_MAPBOX_ACCESS_TOKEN ||
  'pk.test.mock-token-for-testing-purposes';

function MapContainer({
  properties,
  center,
  onCenterChange,
  onMarkerClick,
  onBoundaryChange,
  onMapLoaded,
  boundaryActive
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const drawRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (mapRef.current) return;

    const style = import.meta.env.VITE_MAPBOX_STYLE || 'mapbox://styles/mapbox/streets-v11';

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style,
      center: center || [-122.4194, 37.7749],
      zoom: 10
    });

    mapRef.current = map;
    window.mapboxMap = map;

    const draw = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        polygon: true,
        trash: true
      }
    });
    map.addControl(draw);
    drawRef.current = draw;
    window.mapboxDraw = draw;

    map.on('load', () => {
      setMapLoaded(true);
      onMapLoaded?.();
    });

    map.on('moveend', () => {
      const c = map.getCenter();
      onCenterChange?.([c.lng, c.lat]);
    });

    map.on('draw.create', (e) => {
      const feature = e.features[0];
      if (feature && feature.geometry && feature.geometry.type === 'Polygon') {
        const coords = feature.geometry.coordinates[0];
        onBoundaryChange?.(coords);
      }
    });

    return () => {
      map.remove();
      mapRef.current = null;
      window.mapboxMap = null;
      window.mapboxDraw = null;
    };
  }, [center, onBoundaryChange, onCenterChange, onMapLoaded]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    const existing = document.querySelectorAll('[data-testid^="map-marker-"]');
    existing.forEach((el) => el.remove());

    properties.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'map-marker';
      el.setAttribute('data-testid', `map-marker-${p.id}`);
      el.addEventListener('click', () => onMarkerClick?.(p.id));

      new mapboxgl.Marker(el).setLngLat([p.longitude, p.latitude]).addTo(map);
    });
  }, [properties, onMarkerClick]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !center) return;
    map.setCenter(center);
  }, [center]);

  return (
    <div className="map-wrapper" data-testid="map-container">
      <div id="map" ref={mapContainerRef} />
      {boundaryActive && (
        <div
          data-testid="boundary-active"
          style={{ display: 'none' }}
        />
      )}
      {mapLoaded && (
        <div
          id="map-loaded-indicator"
          data-testid="map-loaded"
          style={{ display: 'none' }}
        />
      )}
    </div>
  );
}

export default MapContainer;
