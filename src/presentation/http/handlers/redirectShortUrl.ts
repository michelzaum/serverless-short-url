import { APIGatewayProxyEventV2 } from "aws-lambda";
import { redirectShortUrlUseCase } from "../../../main/factories";
import { formatResponse } from "../../../shared/utils/formatResponse";
import { AppError } from "../../../application/errors/AppError";
import { HttpCodes } from "../../../shared/httpCodes";

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const code = event.pathParameters?.code;

    if (!code) {
      return formatResponse(HttpCodes.BadRequest, {
        message: 'Code is required',
      });
    }

    const response = await redirectShortUrlUseCase.execute(code);

    return formatResponse(HttpCodes.Found,
      {},
      { Location: response }
    );
  } catch (error) {
    if (error instanceof AppError) {
      return formatResponse(error.statusCode, {
        message: error.message,
      });
    }

    return formatResponse(HttpCodes.InternalServerError, {
      message: 'An error happened while redirecting to the url.',
    })
  }
}
