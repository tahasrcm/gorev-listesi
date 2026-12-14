import { useEffect, useState } from 'react';

/**
 * useState gibi çalışır, ama değeri tarayıcının LocalStorage'ında saklar.
 * Sayfa yenilense bile veriler kaybolmaz.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Değer her değiştiğinde LocalStorage'a yaz
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
