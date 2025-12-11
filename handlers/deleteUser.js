import { removeUser } from "../lib/dynamo.js";

export const deleteUser = async (event) => {
  const { id } = event.pathParameters;
  await removeUser(id);
  return { statusCode: 204 };
};


