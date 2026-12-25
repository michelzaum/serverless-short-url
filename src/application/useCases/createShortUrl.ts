import { LinkRepository } from "../../domain/repositories/linkRepository";
import { formatResponse } from "../../shared/utils/formatResponse";
import { generateCode } from "../../shared/utils/generateCode";
import { isValidUrl } from "../../shared/utils/isValidUrl";

export class CreateShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(originalUrl: string) {
    if (!originalUrl || !isValidUrl(originalUrl)) {
      return formatResponse(400, {
        message: 'Missing or invalid url',
      });
    }

    const code = generateCode();

    const result = await this.linkRepository.createShortUrl(originalUrl, code);

    return result;
  }
}
