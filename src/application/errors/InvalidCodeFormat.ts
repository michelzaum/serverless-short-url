import { HttpCodes } from "../../shared/httpCodes";
import { AppError } from "./AppError";

export class InvalidCodeFormatError extends AppError {
  constructor() {
    super(
      'Invalid code format',
      HttpCodes.BadRequest,
      true,
      'Code format is invalid'
    );
  }
}
