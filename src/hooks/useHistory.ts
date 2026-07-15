import { useState } from 'react';
import type { TripResult } from '../types';

const KEY = 'ecotrip-history';

export function useHistory() {
  const [items, setItems] = useState<TripResult[]>(() => {
    try {
      return typeof window === 'undefined' ? [] : JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
      return [];
    }
  });

  const save = (result: TripResult) => setItems((previous) => {
    const next = [result, ...previous].slice(0, 25);
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  });
  const remove = (id: string) => setItems((previous) => {
    const next = previous.filter((item) => item.id !== id);
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  });
  const clear = () => {
    localStorage.removeItem(KEY);
    setItems([]);
  };

  return { items, save, remove, clear };
}
