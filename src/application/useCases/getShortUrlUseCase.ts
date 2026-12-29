import { LinkRepository } from "../../domain/repositories/linkRepository";

export class GetShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(code: string) {
    const item = await this.linkRepository.redirectShortUrl(code);

    if (!item) {
      throw Error('Url not found');
    }

    return item.originalUrl;
  }
}
