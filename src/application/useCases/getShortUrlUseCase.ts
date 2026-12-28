import { LinkRepository } from "../../domain/repositories/linkRepository";

export class GetShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(code: string) {
    const response = await this.linkRepository.redirectShortUrl(code);

    if (!response) {
      throw Error('Url not found');
    }

    return response;
  }
}
