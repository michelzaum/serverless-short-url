export function formatShortUrl(code: string): string {
  const apiUrl = process.env.SHORT_URL_API_URL;
  return `${apiUrl}/${code}`;
}
