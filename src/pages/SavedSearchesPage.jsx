import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SavedSearchesPage() {
  const [searches, setSearches] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const raw = window.localStorage.getItem('savedSearches');
    setSearches(raw ? JSON.parse(raw) : []);
  }, []);

  const handleDelete = (id) => {
    const filtered = searches.filter((s) => s.id !== id);
    setSearches(filtered);
    window.localStorage.setItem('savedSearches', JSON.stringify(filtered));
  };

  if (!searches.length) {
    return <div data-testid="no-saved-searches">No saved searches yet.</div>;
  }

  return (
    <div>
      <h2>Saved Searches</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {searches.map((s) => (
          <li key={s.id} data-testid={`saved-search-${s.id}`}>
            <span>Search #{s.id}</span>
            <button
              type="button"
              data-testid={`load-search-${s.id}`}
              onClick={() => navigate(`/properties?savedSearchId=${s.id}`)}
            >
              Load
            </button>
            <button
              type="button"
              data-testid={`delete-search-${s.id}`}
              onClick={() => handleDelete(s.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SavedSearchesPage;
