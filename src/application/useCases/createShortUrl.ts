import { LinkRepository } from "../../domain/repositories/linkRepository";
import { formatResponse } from "../../shared/utils/formatResponse";
import { generateCode } from "../../shared/utils/generateCode";
import { isValidUrl } from "../../shared/utils/isValidUrl";

export class CreateShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(originalUrl: string) {
    try {
      if (!originalUrl || !isValidUrl(originalUrl)) {
        return formatResponse(400, {
          message: 'Missing or invalid url',
        });
      }

      const code = generateCode();

      await this.linkRepository.createShortUrl(originalUrl, code);

      return formatResponse(201, {
        shortUrl: `http://localhost:3000/${code}`, // temporarily using localhost
      });
    } catch (error) {
      console.log('Error generating new short url: ', error);
    }
  }
}
