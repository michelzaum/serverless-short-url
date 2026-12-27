export interface LinkRepository {
  createShortUrl: (originalUrl: string, code: string) => Promise<void>;
}
