export async function health(event) {
  return {
    statusCode: 200,
    body: JSON.stringify({
      status: "Ok",
    }),
  };
};
