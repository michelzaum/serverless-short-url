import { HttpCodes } from "../../shared/httpCodes";
import { AppError } from "./AppError";

export class NotFoundError extends AppError {
  constructor() {
    super(
      'Not Found',
      HttpCodes.NotFound,
      true,
      'Url not found',
    );
  }
}
