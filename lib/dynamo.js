import {
  DynamoDBClient
} from "@aws-sdk/client-dynamodb";

import {
  DynamoDBDocumentClient,
  PutCommand,
  DeleteCommand,
  UpdateCommand,
  ScanCommand
} from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);

const TABLE = process.env.USERS_TABLE;


// UPDATE
export const updateUser = async (id, data) => {
  const update = await ddb.send(new UpdateCommand({
    TableName: TABLE,
    Key: { id },
    UpdateExpression: "SET #name = :name, #email = :email",
    ExpressionAttributeNames: { "#name": "name", "#email": "email" },
    ExpressionAttributeValues: {
      ":name": data.name,
      ":email": data.email
    },
    ReturnValues: "ALL_NEW"
  }));
  return update.Attributes;
};

// DELETE
export const removeUser = async (id) => {
  await ddb.send(new DeleteCommand({
    TableName: TABLE,
    Key: { id }
  }));
};

// CREATE
export const createUser = async (item) => {
  await ddb.send(new PutCommand({
    TableName: TABLE,
    Item: item
  }));
  return item;
};

// READ ALL
export const getUsers = async () => {
  const result = await ddb.send(new ScanCommand({
    TableName: TABLE
  }));
  return result.Items;
};