const key = "rrstudio.estimate.v1";

// Only service IDs are kept, for the current browser tab. Links to the
// contact page also carry these IDs so checkout works without storage.
export function readSelection() {
  try {
    const ids = JSON.parse(sessionStorage.getItem(key));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export function saveSelection(ids) {
  try {
    if (ids.length) sessionStorage.setItem(key, JSON.stringify(ids));
    else sessionStorage.removeItem(key);
  } catch {
    // Storage may be disabled in private browsing.
  }
}
