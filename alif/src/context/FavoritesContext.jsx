import React, { createContext, useState, useContext, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
    return useContext(FavoritesContext);
};

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        const localData = localStorage.getItem('favorites');
        return localData ? JSON.parse(localData) : [];
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (product) => {
        setFavorites(prevItems => {
            const isFavorite = prevItems.some(item => item.id === product.id);
            if (isFavorite) {
                return prevItems.filter(item => item.id !== product.id);
            } else {
                return [...prevItems, product];
            }
        });
    };
    
    const isFavorite = (productId) => {
        return favorites.some(item => item.id === productId);
    }

    const value = {
        favorites,
        toggleFavorite,
        isFavorite
    };

    return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};