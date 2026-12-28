// Prefix an app path with Astro's base so links work under /omabang/.
export const url = (path: string): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') return `${base}/`;
  return `${base}/${path.replace(/^\//, '')}`;
};
