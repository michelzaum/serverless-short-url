import { LinkRepository } from "../../domain/repositories/linkRepository";

import { formatShortUrl } from "../../shared/utils/formatShortUrl";
import { generateCode } from "../../shared/utils/generateCode";
import { isValidUrl } from "../../shared/utils/isValidUrl";
import { InvalidUrlError } from "../errors/InvalidUrl";
import { UrlIsRequiredError } from "../errors/UrlIsRequired";

export class CreateShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(originalUrl: string) {
    if (!originalUrl) {
      throw new UrlIsRequiredError();
    }

    if (!isValidUrl(originalUrl)) {
      throw new InvalidUrlError();
    }

    const code = generateCode();

    await this.linkRepository.createShortUrl(originalUrl, code);

    return formatShortUrl(code);
  }
}
