export function pathForSection(sectionId) {
  return !sectionId || sectionId === 'home' ? '/' : `/${sectionId}`;
}

export function sectionFromLocation() {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (hash) return hash;
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
  return path || 'home';
}

export function legalRouteFromPath(path = window.location.pathname) {
  const clean = path.replace(/^\/+|\/+$/g, '').trim();
  if (clean === 'privacy-policy' || clean === 'privacy') return 'privacy';
  if (clean === 'terms-of-use' || clean === 'terms' || clean === 'tnc') return 'terms';
  return null;
}

function notifyRoute(path) {
  window.dispatchEvent(new CustomEvent('ola:route-change', { detail: { path } }));
}

export function navigateToSection(sectionId, event) {
  if (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) {
      return;
    }
    event.preventDefault();
  }

  const targetId = sectionId || 'home';
  const nextPath = pathForSection(targetId);

  if (window.location.pathname !== nextPath || window.location.hash) {
    window.history.pushState(null, '', nextPath);
  }
  notifyRoute(nextPath);

  if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function navigateToPage(path, event) {
  if (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) {
      return;
    }
    event.preventDefault();
  }

  if (window.location.pathname !== path || window.location.hash) {
    window.history.pushState(null, '', path);
  }
  notifyRoute(path);
  window.scrollTo({ top: 0, behavior: 'auto' });
}
