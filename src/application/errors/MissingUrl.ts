import { HttpCodes } from "../../shared/httpCodes";
import { AppError } from "./AppError";

export class MissingUrlError extends AppError {
  constructor() {
    super(
      'Missing or invalid Url',
      HttpCodes.BadRequest,
      true,
      'The url is missing or the provided url is invalid',
    );
  }
}
