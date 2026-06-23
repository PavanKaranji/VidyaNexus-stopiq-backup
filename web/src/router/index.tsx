import {
  Children,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';

type NavigationState = unknown;

type RouterLocation = {
  pathname: string;
  search: string;
  hash: string;
  state: NavigationState;
};

type NavigateOptions = {
  replace?: boolean;
  state?: NavigationState;
};

type RouterContextValue = {
  location: RouterLocation;
  navigate: (to: string, options?: NavigateOptions) => void;
};

const RouterContext = /* @__PURE__ */ createContext<RouterContextValue | null>(null);

function getWindow(): Window | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  return window;
}

const HISTORY_STATE_KEY = 'usr';

const normalizePath = (path: string) => {
  if (path === '/') return '/';
  if (path.endsWith('/') && path.length > 1) {
    return path.slice(0, -1);
  }
  return path;
};

function isMatch(routePath: string, pathname: string) {
  if (routePath === '*') return true;
  return normalizePath(routePath) === normalizePath(pathname);
}

export function BrowserRouter({ children }: { children: ReactNode }) {
  const win = getWindow();

  const [location, setLocation] = useState<RouterLocation>(() => {
    if (!win) {
      return { pathname: '/', search: '', hash: '', state: null };
    }
    const { pathname, search, hash } = win.location;
    const state = (win.history.state && win.history.state[HISTORY_STATE_KEY]) ?? null;
    return { pathname, search, hash, state };
  });

  const handleLocationChange = useCallback(() => {
    const nextWindow = getWindow();
    if (!nextWindow) return;
    const { pathname, search, hash } = nextWindow.location;
    const state =
      (nextWindow.history.state && nextWindow.history.state[HISTORY_STATE_KEY]) ?? null;
    setLocation({ pathname, search, hash, state });
  }, []);

  useEffect(() => {
    const nextWindow = getWindow();
    if (!nextWindow) return;
    const onPopState = () => handleLocationChange();
    nextWindow.addEventListener('popstate', onPopState);
    return () => {
      nextWindow.removeEventListener('popstate', onPopState);
    };
  }, [handleLocationChange]);

  const navigate = useCallback<RouterContextValue['navigate']>((to, options) => {
    const nextWindow = getWindow();
    if (!nextWindow) return;
    const { replace = false, state = null } = options ?? {};
    const url = new URL(to, nextWindow.location.origin);
    const historyState = { [HISTORY_STATE_KEY]: state };
    if (replace) {
      nextWindow.history.replaceState(historyState, '', url.pathname + url.search + url.hash);
    } else {
      nextWindow.history.pushState(historyState, '', url.pathname + url.search + url.hash);
    }
    setLocation({ pathname: url.pathname, search: url.search, hash: url.hash, state });
  }, []);

  const value = useMemo<RouterContextValue>(() => ({ location, navigate }), [location, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useLocation(): RouterLocation {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useLocation must be used inside a BrowserRouter');
  }
  return context.location;
}

export function useNavigate() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useNavigate must be used inside a BrowserRouter');
  }
  return context.navigate;
}

interface RouteProps {
  path: string;
  element: ReactNode;
}

export function Route(props: RouteProps) {
  void props;
  return null;
}

export function Routes({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const elements = Children.toArray(children) as ReactElement<RouteProps>[];

  for (const element of elements) {
    if (!isValidElement<RouteProps>(element)) continue;
    const { path, element: routeElement } = element.props;
    if (typeof path !== 'string') continue;
    if (isMatch(path, pathname)) {
      return <>{routeElement}</>;
    }
  }

  return null;
}

export function Navigate({ to, replace, state }: { to: string; replace?: boolean; state?: NavigationState }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { replace, state });
  }, [navigate, replace, state, to]);
  return null;
}

export function Outlet({ children }: { children?: ReactNode }) {
  return <>{children ?? null}</>;
}

export function useOutlet() {
  return null;
}
