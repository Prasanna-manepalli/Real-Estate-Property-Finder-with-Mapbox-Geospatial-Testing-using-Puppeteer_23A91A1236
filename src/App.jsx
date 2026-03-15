import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import PropertiesPage from './pages/PropertiesPage.jsx';
import PropertyDetailPage from './pages/PropertyDetailPage.jsx';
import AdvancedSearchPage from './pages/AdvancedSearchPage.jsx';
import SavedSearchesPage from './pages/SavedSearchesPage.jsx';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Real Estate Property Finder</h1>
        <nav>
          <Link to="/properties">Properties</Link>
          <Link to="/search">Advanced Search</Link>
          <Link to="/saved-searches">Saved Searches</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/properties" replace />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/property/:id" element={<PropertyDetailPage />} />
          <Route path="/search" element={<AdvancedSearchPage />} />
          <Route path="/saved-searches" element={<SavedSearchesPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
