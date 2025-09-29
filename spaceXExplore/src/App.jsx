import React from 'react';
import { FavoritesProvider } from './context/FavoritesContext';
import Home from './pages/Home';

export default function App() {
  return (
    <FavoritesProvider>
      <Home />
    </FavoritesProvider>
  );
}
