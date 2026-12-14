/** Keep existing project URLs and the approved hash links working together. */
export function canonicalRoute(route: string): string {
  const [pathname, query] = route.split('?');
  let path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/trips/create') path = '/create';
  const workspace = path.match(/^\/trips\/([^/]+)\/workspace(?:\/(overview|schedule|packing|expenses|members))?$/);
  const members = path.match(/^\/trips\/([^/]+)\/members$/);
  const edit = path.match(/^\/trips\/([^/]+)\/edit$/);
  if (workspace) path = `/workspace/${workspace[1]}/${workspace[2] || 'overview'}`;
  if (members) path = `/workspace/${members[1]}/members`;
  if (edit) path = `/edit/${edit[1]}`;
  return path + (query ? `?${query}` : '');
}

export function initializeRouting() {
  const route = location.hash.startsWith('#/')
    ? location.hash.slice(1)
    : location.pathname + location.search;
  const canonical = canonicalRoute(route);
  // One canonical entry point makes refreshes and legacy deep links reliable.
  if (location.pathname !== '/' || location.search || (location.hash.startsWith('#/') && route !== canonical)) {
    history.replaceState(history.state, '', `/#${canonical}`);
  }
}
