import { DynamoDBClient, CreateTableCommand } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const endpoint = process.env.DYNAMODB_ENDPOINT || "http://localhost:8000";

const client = new DynamoDBClient({
  endpoint,
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "fakeMyKeyId",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "fakeSecretAccessKey"
  }
});

export const docClient = DynamoDBDocumentClient.from(client, {
  marshallOptions: { removeUndefinedValues: true }
});

const TABLE_NAME = "Signups";

export const initDb = async (retries = 5, delay = 2000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const params = {
        TableName: TABLE_NAME,
        KeySchema: [
          { AttributeName: "id", KeyType: "HASH" } // Partition key
        ],
        AttributeDefinitions: [
          { AttributeName: "id", AttributeType: "S" },
          { AttributeName: "category", AttributeType: "S" }
        ],
        GlobalSecondaryIndexes: [
          {
            IndexName: "CategoryIndex",
            KeySchema: [
              { AttributeName: "category", KeyType: "HASH" }
            ],
            Projection: { ProjectionType: "ALL" },
            ProvisionedThroughput: {
              ReadCapacityUnits: 5,
              WriteCapacityUnits: 5
            }
          }
        ],
        ProvisionedThroughput: {
          ReadCapacityUnits: 5,
          WriteCapacityUnits: 5
        }
      };
      
      await client.send(new CreateTableCommand(params));
      console.log(`Table '${TABLE_NAME}' created successfully.`);
      return; 
    } catch (err) {
      if (err.name === "ResourceInUseException") {
        console.log(`Table '${TABLE_NAME}' already exists.`);
        return; 
      }
      
      console.log(`Connection failed. Retrying... (${i + 1}/${retries})`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
  console.error("Failed to initialize DynamoDB after multiple retries.");
};
