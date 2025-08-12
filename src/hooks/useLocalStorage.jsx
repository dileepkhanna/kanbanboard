import { useState, useEffect } from "react";

// Simple useLocalStorage hook to persist a value (JSON) under a given key.
// Returns [value, setValue]. Mirrors useState API.

export default function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch (err) {
      console.error("useLocalStorage parse error:", err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch (err) {
      console.error("useLocalStorage set error:", err);
    }
  }, [key, state]);

  return [state, setState];
}
