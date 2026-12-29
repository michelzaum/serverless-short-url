import { APIGatewayProxyEventV2 } from "aws-lambda";
import { redirectShortUrlUseCase } from "../../../main/factories";
import { formatResponse } from "../../../shared/utils/formatResponse";

export async function handler(event: APIGatewayProxyEventV2) {
  try {
    const code = event.pathParameters?.code;

    if (!code) {
      return formatResponse(400, {
        message: 'Code is required',
      });
    }

    const response = await redirectShortUrlUseCase.execute(code);

    return formatResponse(302,
      {},
      { Location: response }
    );
  } catch {
    return formatResponse(500, {
      message: 'some error happened',
    });
  }
}
