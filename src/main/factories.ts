import { DynamoDbLinkRepository } from '../infrastructure/database/dynamodb/dynamoDbLinkRepository'

import { CreateShortUrlUseCase } from "../application/useCases/createShortUrl";
import { GetShortUrlUseCase } from '../application/useCases/getShortUrlUseCase';

const dynamoDbLinkRepository = new DynamoDbLinkRepository();

const createShortUrlUseCase = new CreateShortUrlUseCase(dynamoDbLinkRepository);
const redirectShortUrlUseCase = new GetShortUrlUseCase(dynamoDbLinkRepository);

export { createShortUrlUseCase, redirectShortUrlUseCase };
