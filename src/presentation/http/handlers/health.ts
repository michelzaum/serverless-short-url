import { formatResponse } from "../../../shared/utils/formatResponse"

export async function handler() {
  return formatResponse(200, { status: 'Ok!' });
};
