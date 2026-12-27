import { LinkRepository } from "../../domain/repositories/linkRepository";

import { formatShortUrl } from "../../shared/utils/formatShortUrl";
import { generateCode } from "../../shared/utils/generateCode";
import { isValidUrl } from "../../shared/utils/isValidUrl";

export class CreateShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(originalUrl: string) {
    try {
      if (!originalUrl || !isValidUrl(originalUrl)) {
        return new Error('Missing or invalid url');
      }

      const code = generateCode();

      await this.linkRepository.createShortUrl(originalUrl, code);

      return formatShortUrl(code);
    } catch (error) {
      throw new Error(`Error generating new short url: ${error}`);
    }
  }
}
