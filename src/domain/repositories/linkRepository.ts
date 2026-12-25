export interface LinkRepository {
  createShortUrl: (url: string) => Promise<string>;
}
