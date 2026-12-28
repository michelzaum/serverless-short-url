import { formatResponse } from "../../../shared/utils/formatResponse";

export async function handler() {
  return formatResponse(200, {
    message: 'everything ok with redirectShortUrl!',
  });
}
