import express from 'express';
import cors from 'cors';
import { docClient, initDb } from './db.js';
import { ScanCommand, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 3001;
const TABLE_NAME = "Signups";

app.use(cors());
app.use(express.json());

// GET all signups or filter by category
app.get('/api/signups', async (req, res) => {
  const { category } = req.query;

  try {
    if (category) {
      const queryParams = {
        TableName: TABLE_NAME,
        IndexName: 'CategoryIndex',
        KeyConditionExpression: 'category = :cat',
        ExpressionAttributeValues: {
          ':cat': category
        }
      };
      const { Items } = await docClient.send(new QueryCommand(queryParams));
      return res.status(200).json(Items || []);
    } else {
      const scanParams = {
        TableName: TABLE_NAME
      };
      const { Items } = await docClient.send(new ScanCommand(scanParams));
      return res.status(200).json(Items || []);
    }
  } catch (err) {
    console.error("Error fetching signups:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// POST a new signup
app.post('/api/signups', async (req, res) => {
  const { name, email, phone, category } = req.body;

  if (!name || !email || !phone || !category) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const id = uuidv4();
    const newSignup = {
      id,
      name,
      email,
      phone,
      category,
      createdAt: new Date().toISOString()
    };

    const putParams = {
      TableName: TABLE_NAME,
      Item: newSignup
    };

    // Simulate 5 second delay
    setTimeout(async () => {
      try {
        await docClient.send(new PutCommand(putParams));
        res.status(201).json(newSignup);
      } catch (err) {
        console.error("Error saving signup:", err);
        res.status(500).json({ error: "Internal Server Error" });
      }
    }, 5000);

  } catch (err) {
    console.error("Error processing signup:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start the server and initialize the DB if not in test env
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, async () => {
    console.log(`API running on http://localhost:${PORT}`);
    await initDb();
  });
}

export default app;
