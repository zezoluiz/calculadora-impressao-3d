import { useCallback, useRef, useEffect } from 'react';

export const useChangeHistory = () => {
  const historyRef = useRef([]);

  const addChange = useCallback((action, details) => {
    const change = {
      timestamp: new Date().toISOString(),
      action,
      details,
      id: Math.random().toString(36).substring(7)
    };
    historyRef.current.unshift(change);
    // Manter apenas os últimos 50 eventos
    if (historyRef.current.length > 50) {
      historyRef.current = historyRef.current.slice(0, 50);
    }
  }, []);

  const getHistory = useCallback(() => {
    return historyRef.current;
  }, []);

  const clearHistory = useCallback(() => {
    historyRef.current = [];
  }, []);

  return {
    addChange,
    getHistory,
    clearHistory
  };
};
