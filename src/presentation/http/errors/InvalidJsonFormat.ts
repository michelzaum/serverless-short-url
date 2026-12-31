import { HttpCodes } from "../../../shared/httpCodes";
import { AppError } from "../../../application/errors/AppError";

export class InvalidJsonFormatError extends AppError {
  constructor() {
    super(
      'Invalid JSON body',
      HttpCodes.BadRequest,
      true,
      'JSON format is invalid',
    );
  }
}
