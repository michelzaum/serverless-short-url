export function isValidUrl(url: string): boolean {
  try {
    const newUrl = new URL(url);

    return newUrl.protocol === 'https:' || newUrl.protocol === 'http:';
  } catch {
    return false;
  }
}
