import { APIGatewayProxyEventV2 } from "aws-lambda";

import { createShortUrlUseCase } from '../../../main/factories';

import { formatResponse } from "../../../shared/utils/formatResponse";
import { AppError } from "../../../application/errors/AppError";

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const { url } = JSON.parse(event.body || '{}');

    const response = await createShortUrlUseCase.execute(url);

    return formatResponse(201, {
      shortUrl: response,
    });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return formatResponse(400, {
        message: 'Invalid JSON body',
      });
    }

    if (error instanceof AppError) {
      return formatResponse(error.statusCode, {
        message: error.description,
      });
    }

    return formatResponse(500, {
      message: 'An error happened while creating short url.',
    });
  }
}
