import request from 'supertest';
import app from './index.js';
import { mockClient } from 'aws-sdk-client-mock';
import { DynamoDBDocumentClient, ScanCommand, PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';

const ddbMock = mockClient(DynamoDBDocumentClient);

describe('API Endpoints', () => {
  beforeEach(() => {
    ddbMock.reset();
  });

  it('GET /api/signups should return a list of signups', async () => {
    ddbMock.on(ScanCommand).resolves({
      Items: [{ id: '1', name: 'John Doe', email: 'john@example.com', phone: '1234567890', category: 'colors' }]
    });

    const res = await request(app).get('/api/signups');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].name).toEqual('John Doe');
  });

  it('GET /api/signups?category=colors should filter by category', async () => {
    ddbMock.on(QueryCommand).resolves({
      Items: [{ id: '1', name: 'John Doe', email: 'john@example.com', phone: '1234567890', category: 'colors' }]
    });

    const res = await request(app).get('/api/signups?category=colors');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].category).toEqual('colors');
  });

  it('POST /api/signups should validate missing fields', async () => {
    const res = await request(app)
      .post('/api/signups')
      .send({ name: 'John Doe' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Missing required fields');
  });
});
