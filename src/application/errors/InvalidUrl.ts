import { HttpCodes } from "../../shared/httpCodes";
import { AppError } from "./AppError";

export class InvalidUrlError extends AppError {
  constructor() {
    super(
      'Invalid url',
      HttpCodes.BadRequest,
      true,
      'The url should have HTTP or HTTPS protocol',
    );
  }
}
