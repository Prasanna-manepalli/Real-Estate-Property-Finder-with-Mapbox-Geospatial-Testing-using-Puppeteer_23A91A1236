import React from 'react';
import { Link } from 'react-router-dom';

function PropertyCard({ property, isHighlighted, onSave }) {
  const {
    id,
    title,
    price,
    address,
    city,
    state,
    zipcode,
    latitude,
    longitude
  } = property;

  return (
    <div
      className={`property-card ${isHighlighted ? 'property-card-highlighted' : ''}`}
      data-testid={`property-card-${id}`}
      data-latitude={latitude}
      data-longitude={longitude}
    >
      <h3 data-testid={`property-title-${id}`}>
        <Link to={`/property/${id}`}>{title}</Link>
      </h3>
      <div data-testid={`property-price-${id}`}>${price.toLocaleString()}</div>
      <div data-testid={`property-address-${id}`}>
        {address}, {city}, {state} {zipcode}
      </div>
      <button
        type="button"
        onClick={() => onSave(property)}
        data-testid={`save-property-${id}`}
      >
        Save Property
      </button>
    </div>
  );
}

export default PropertyCard;
