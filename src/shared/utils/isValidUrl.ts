export function isValidUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false;

  try {
    const newUrl = new URL(url);

    return newUrl.protocol === 'https:' || newUrl.protocol === 'http:';
  } catch {
    return false;
  }
}
