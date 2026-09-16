export function normalizeApiBaseUrl(value: string): string {
  let url: URL;
  try { url = new URL(value.trim()); } catch { throw new Error("Enter a complete backend URL, including http:// or https://."); }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error("Use an HTTP(S) URL without embedded credentials, query or fragment.");
  }
  const host = url.hostname;
  const local = host === 'localhost' || host === '[::1]' || /^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^172\.(1[6-9]|2\d|3[01])\./.test(host);
  if (url.protocol !== 'https:' && !local) throw new Error("Use HTTPS for a remote backend; HTTP is only supported for local development.");
  return url.toString().replace(/\/+$/, '');
}

export function displayMeasurement(value: unknown, digits = 1, suffix = ''): string {
  return typeof value === 'number' && Number.isFinite(value) ? `${value.toFixed(digits)}${suffix}` : 'Unavailable';
}
