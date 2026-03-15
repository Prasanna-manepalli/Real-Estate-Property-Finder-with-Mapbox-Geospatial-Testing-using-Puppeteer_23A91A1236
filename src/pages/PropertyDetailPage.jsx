import React from 'react';
import { useParams } from 'react-router-dom';
import properties from '../data/properties.json';
import amenities from '../data/amenities.json';
import { haversineDistance } from '../utils/geo.js';

function PropertyDetailPage() {
  const { id } = useParams();
  const property = properties.find((p) => String(p.id) === String(id));

  if (!property) {
    return <div>Property not found</div>;
  }

  const amenityDistances = amenities.map((a) => ({
    ...a,
    distanceKm: haversineDistance(
      property.latitude,
      property.longitude,
      a.latitude,
      a.longitude
    )
  }));

  return (
    <div data-testid="property-detail-container">
      <h2 data-testid="property-title">{property.title}</h2>
      <div data-testid="property-price">${property.price.toLocaleString()}</div>
      <div data-testid="property-full-address">
        {property.address}, {property.city}, {property.state} {property.zipcode}
      </div>
      <div
        data-testid="property-map"
        style={{ width: '100%', height: '300px', border: '1px solid #e5e7eb', marginTop: '1rem' }}
      >
        Map placeholder
      </div>
      <div data-testid="property-coordinates">
        Lat: {property.latitude}, Lng: {property.longitude}
      </div>
      <section data-testid="nearby-amenities">
        <h3>Nearby Amenities</h3>
        <ul>
          {amenityDistances.map((a) => (
            <li key={a.id} data-testid={`amenity-distance-${a.id}`}>
              {a.name} - {a.distanceKm.toFixed(2)} km
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default PropertyDetailPage;
