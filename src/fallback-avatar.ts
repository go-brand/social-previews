const FALLBACK_AVATAR_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#e5e7eb"/><circle cx="32" cy="25" r="11" fill="#9ca3af"/><path d="M12 59a20 20 0 0 1 40 0" fill="#9ca3af"/></svg>';

export const FALLBACK_AVATAR_URL = `data:image/svg+xml,${encodeURIComponent(FALLBACK_AVATAR_SVG)}`;
