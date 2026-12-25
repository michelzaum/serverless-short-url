import { formatResponse } from "../../../utils/formatResponse"

export async function handler() {
  return formatResponse(200, { status: 'Ok!' });
};
