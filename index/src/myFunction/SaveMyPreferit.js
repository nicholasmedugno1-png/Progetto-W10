import { useEffect, useState } from "react";

const STORAGE_KEY = "weather_favorites";

export function SaveMyPreferit() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignora errori di storage
    }
  }, [favorites]);

  const toggleFavorite = (cityName) => {
    if (!cityName) return;
    setFavorites((prev) => {
      const exists = prev.some(
        (item) => item.toLowerCase() === cityName.toLowerCase()
      );
      if (exists) {
        return prev.filter(
          (item) => item.toLowerCase() !== cityName.toLowerCase()
        );
      }
      return [...prev, cityName];
    });
  };

  return { favorites, toggleFavorite };
}