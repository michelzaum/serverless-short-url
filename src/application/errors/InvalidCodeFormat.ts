import { HttpCodes } from "../../shared/httpCodes";

export class InvalidCodeFormat extends Error {
  public readonly name = 'Invalid code format';
  public readonly httpCode = HttpCodes.BadRequest;
  public readonly isOperational = true;
  public readonly message = 'Code format is invalid';
}
