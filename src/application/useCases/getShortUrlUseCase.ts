import { Link } from "../../domain/entities/link";
import { LinkRepository } from "../../domain/repositories/linkRepository";

export class GetShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(code: string) {
    const { originalUrl } = await this.linkRepository.redirectShortUrl(code) as Link;

    if (!originalUrl) {
      throw Error('Url not found');
    }

    return originalUrl;
  }
}
