export async function handler() {
  return {
    statusCode: 201,
    body: JSON.stringify({
      message: 'All good from createShortUrl',
    })
  }
}
