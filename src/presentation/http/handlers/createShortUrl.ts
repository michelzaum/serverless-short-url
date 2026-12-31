import { APIGatewayProxyEventV2 } from "aws-lambda";

import { createShortUrlUseCase } from '../../../main/factories';

import { formatResponse } from "../../../shared/utils/formatResponse";
import { AppError } from "../../../application/errors/AppError";
import { HttpCodes } from "../../../shared/httpCodes";
import { InvalidJsonFormatError } from "../errors/InvalidJsonFormat";

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    if (!event.body) {
      throw new InvalidJsonFormatError();
    }

    const body = JSON.parse(event.body);

    if (
      !body
      || typeof body !== 'object'
      || Array.isArray(body)
    ) {
      throw new InvalidJsonFormatError();
    }

    const { url } = body;
    const response = await createShortUrlUseCase.execute(url);

    return formatResponse(HttpCodes.Created, {
      shortUrl: response,
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return formatResponse(HttpCodes.BadRequest, {
        message: 'Invalid JSON format',
      });
    }

    if (error instanceof AppError) {
      return formatResponse(error.statusCode, {
        message: error.description,
      });
    }

    return formatResponse(HttpCodes.InternalServerError, {
      message: 'An error happened while creating short url.',
    });
  }
}
