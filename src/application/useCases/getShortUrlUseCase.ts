import { LinkRepository } from "../../domain/repositories/linkRepository";
import { isValidCodeFormat } from "../../shared/utils/isValidCodeFormat";
import { InvalidCodeFormatError } from "../errors/InvalidCodeFormat";
import { NotFoundError } from "../errors/NotFound";

export class GetShortUrlUseCase {
  constructor(private readonly linkRepository: LinkRepository) { }

  async execute(code: string) {
    if (!isValidCodeFormat(code)) {
      throw new InvalidCodeFormatError();
    }

    const item = await this.linkRepository.redirectShortUrl(code);

    if (!item) {
      throw new NotFoundError();
    }

    return item.originalUrl;
  }
}
