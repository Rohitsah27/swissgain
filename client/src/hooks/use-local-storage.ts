import { useState, useEffect } from 'react';
import { SwissGainData } from '@/types';
import { getStorageData, setStorageData } from '@/lib/storage';

export const useLocalStorage = () => {
  const [data, setData] = useState<SwissGainData>(getStorageData());

  useEffect(() => {
    const handleStorageChange = () => {
      setData(getStorageData());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const updateData = (updater: (data: SwissGainData) => SwissGainData) => {
    const newData = updater(data);
    setStorageData(newData);
    setData(newData);
  };

  return { data, updateData };
};
