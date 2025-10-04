import { useState, useEffect } from "react";

export function useLocalStorage(key: string, initialValue: string | null) {
  const [value, setValue] = useState<string | null>(() => {
    try {
      return localStorage.getItem(key) ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    // console.log(`=== DEBUG: useLocalStorage [${key}] ===`);
    // console.log(`Setting value:`, value);

    // Only remove from localStorage if value is explicitly null AND it was previously set
    // Don't remove if it's the initial null value
    if (value === null) {
      const existingValue = localStorage.getItem(key);
      if (existingValue !== null) {
        console.log(
          `Removing ${key} from localStorage (was: ${existingValue})`
        );
        localStorage.removeItem(key);
      } else {
        console.log(`Keeping ${key} as null in localStorage (initial state)`);
      }
    } else {
      console.log(`Setting ${key} to localStorage:`, value);
      localStorage.setItem(key, value);
    }

    console.log(`Current localStorage [${key}]:`, localStorage.getItem(key));
  }, [key, value]);

  return [value, setValue] as const;
}
