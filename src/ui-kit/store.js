import { useSyncExternalStore } from 'react';

// Простой стор без зависимостей.
// createStore({ count: 0 }) -> { getState, setState, subscribe, useStore }

export function createStore(initialState = {}) {
  let state = initialState;
  const listeners = new Set();

  const getState = () => state;

  const setState = (patch) => {
    const next = typeof patch === 'function' ? patch(state) : patch;
    if (next === state) return;
    state = { ...state, ...next };
    listeners.forEach((listener) => listener());
  };

  const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  // Хук: useStore((s) => s.count)
  const useStore = (selector = (s) => s) =>
    useSyncExternalStore(subscribe, () => selector(getState()));

  return { getState, setState, subscribe, useStore };
}
