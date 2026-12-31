import { HttpCodes } from "../../shared/httpCodes";
import { AppError } from "./AppError";

export class UrlIsRequiredError extends AppError {
  constructor() {
    super(
      'Missing Url',
      HttpCodes.BadRequest,
      true,
      'The url is required',
    );
  }
}
