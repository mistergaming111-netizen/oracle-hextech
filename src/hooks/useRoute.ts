import { useCallback, useEffect, useState } from 'react';
import type { Route } from '../data/modes';

const ROUTES: Route[] = ['home', 'classique', 'citation', 'splash', 'competence', 'emoji', 'lore', 'survie', 'codex'];

function parse(): Route {
  const h = window.location.hash.replace(/^#\/?/, '');
  return (ROUTES as string[]).includes(h) ? (h as Route) : 'home';
}

export function useRoute(): [Route, (r: Route) => void] {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = useCallback((r: Route) => {
    window.location.hash = r === 'home' ? '/' : `/${r}`;
  }, []);
  return [route, go];
}
