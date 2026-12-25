import { PutCommand } from '@aws-sdk/lib-dynamodb';

import { dynamoDBClient } from '../dynamodb/dynamoDbClient';
import { LinkRepository } from "../../../domain/repositories/linkRepository";

export class DynamoDbLinkRepository implements LinkRepository {
  async createShortUrl(originalUrl: string, code: string) {
    const command = new PutCommand({
      TableName: 'LinksTable',
      Item: {
        code,
        originalUrl,
        createdAt: Date.now(),
      },
    });

    const response = await dynamoDBClient.send(command);

    return '';
  }
}
