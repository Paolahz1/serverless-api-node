import { updateUser as updateUserDb } from "../lib/dynamo.js"

export const updateUser = async (event) => {
  const { id } = event.pathParameters;
  const body = JSON.parse(event.body);
  const { name, email } = body;
  if (!name || !email) {
    return { statusCode: 400, body: JSON.stringify({ error: "name and email are required" }) };
  }
  const updated = await updateUserDb(id, { name, email });
  return { statusCode: 200, body: JSON.stringify(updated) };
};
