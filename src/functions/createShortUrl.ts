import { APIGatewayProxyEventV2 } from "aws-lambda";
import { formatResponse } from "../utils/formatResponse";

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const { url } = JSON.parse(event.body || '{}');

    if (!url) {
      return formatResponse(400, {
        message: 'Missing or invalid url',
      });
    }

    return formatResponse(201, {
      message: 'All good from createShortUrl',
    });
  } catch {
    return formatResponse(500, {
      message: 'An error happened while creating short url.',
    });
  }
}
