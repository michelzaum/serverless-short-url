import { PutCommand } from '@aws-sdk/lib-dynamodb';

import { dynamoDBClient } from '../dynamodb/dynamoDbClient';
import { LinkRepository } from "../../../domain/repositories/linkRepository";

export class DynamoDbLinkRepository implements LinkRepository {
  async createShortUrl(originalUrl: string, code: string) {
    const command = new PutCommand({
      TableName: process.env.SHORT_LINKS_TABLE,
      Item: {
        code,
        originalUrl,
        createdAt: Date.now(),
      },
      ConditionExpression: 'attribute_not_exists(code)',
    });

    await dynamoDBClient.send(command);
  }
}
