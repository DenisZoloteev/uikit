import React, {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';

// Мини-роутер на History API: Router, Route, Link, navigate, useRoute.

const RouterContext = createContext(null);

const subscribeToLocation = (callback) => {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
};

export function Router({ children }) {
  const path = useSyncExternalStore(subscribeToLocation, () => window.location.pathname);
  const value = useMemo(() => ({ path }), [path]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function navigate(to) {
  if (window.location.pathname === to) return;
  window.history.pushState({}, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function useRoute() {
  const { path } = useContext(RouterContext);
  return path;
}

export function Link({ to, children, className, ...rest }) {
  const handleClick = (e) => {
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}

export function Route({ path, children }) {
  const current = useRoute();
  const pattern = new RegExp('^' + path.replace(/:([^/]+)/g, '(?<$1>[^/]+)') + '$');
  const match = current.match(pattern);
  if (!match) return null;

  const params = match.groups || {};
  const child = React.isValidElement(children) ? children : null;
  return child ? React.cloneElement(child, { params }) : children;
}
