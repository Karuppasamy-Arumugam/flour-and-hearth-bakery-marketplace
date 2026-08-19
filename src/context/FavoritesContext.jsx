import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';
import { PRODUCTS } from '../data/products';

const FavoritesContext = createContext();
const STORAGE_KEY = 'flour_hearth_favorites';

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to load favorites from localStorage', e);
      return [];
    }
  });

  const { addToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favoriteIds]);

  const toggleFavorite = (productId) => {
    const product = PRODUCTS.find(p => p.id === productId);
    setFavoriteIds(prev => {
      const isFav = prev.includes(productId);
      if (isFav) {
        addToast(`Removed "${product ? product.name : 'Item'}" from favorites.`, 'info');
        return prev.filter(id => id !== productId);
      } else {
        addToast(`Added "${product ? product.name : 'Item'}" to your favorites!`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId) => favoriteIds.includes(productId);

  const favoriteProducts = PRODUCTS.filter(p => favoriteIds.includes(p.id));

  const clearFavorites = () => {
    setFavoriteIds([]);
    addToast('All favorites cleared.', 'info');
  };

  return (
    <FavoritesContext.Provider value={{
      favoriteIds,
      favoriteProducts,
      favoriteCount: favoriteIds.length,
      toggleFavorite,
      isFavorite,
      clearFavorites
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
