import { Link } from "../entities/link";

export interface LinkRepository {
  createShortUrl: (originalUrl: string, code: string) => Promise<void>;
  redirectShortUrl: (code: string) => Promise<Record<string, any> | undefined>;
}
