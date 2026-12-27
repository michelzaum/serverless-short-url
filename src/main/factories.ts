import { DynamoDbLinkRepository } from '../infrastructure/database/dynamodb/dynamoDbLinkRepository'

import { CreateShortUrlUseCase } from "../application/useCases/createShortUrl";

const dynamoDbLinkRepository = new DynamoDbLinkRepository();

const createShortUrlUseCase = new CreateShortUrlUseCase(dynamoDbLinkRepository);

export { createShortUrlUseCase };
