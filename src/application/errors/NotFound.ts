import { HttpCodes } from "../../shared/httpCodes";

export class NotFound extends Error {
  constructor(private readonly errorMessage: string) {
    super();
  }

  public readonly name = 'Not found';
  public readonly httpCode = HttpCodes.NotFound;
  public readonly isOperational = true;

  public get message(): string {
    return this.errorMessage;
  }
}
