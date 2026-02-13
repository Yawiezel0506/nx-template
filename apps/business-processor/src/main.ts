import { SNSEvent } from 'aws-lambda';

import { createLogger } from '@commerce/logger';

import { parseSnsEvent } from './app/parser';
import { DynamoDBService } from './app/services/dynamodb.service';
import { EventProcessorService } from './app/services/event-processor.service';
import { validateEnvironmentVariables } from './validate-env';

// Validate environment variables at Lambda container initialization (cold start)
// This code runs once when the Lambda container is created, not on every invocation
validateEnvironmentVariables();

const logger = createLogger('BusinessProcessor');

export async function bootstrap(event: SNSEvent): Promise<void> {
  try {
    logger.info('Starting business processor', {
      recordCount: event.Records.length,
    });

    logger.silly('Full SNSEvent received', { snsEvent: event });

    const rawEvents = parseSnsEvent(event);

    const eventProcessor = new EventProcessorService();
    const dynamoDBService = new DynamoDBService();

    const results = await Promise.allSettled(
      rawEvents.map(async (rawEvent) => {
        logger.info('Processing raw event', {
          eventType: rawEvent.eventType,
          eventId: rawEvent.eventId,
        });

        const businessEvent = eventProcessor.processEvent(rawEvent);
        await dynamoDBService.putItem(businessEvent);

        logger.info('Event processed successfully', {
          entityType: businessEvent.entityType,
          entityId: businessEvent.entityId,
          eventTime: businessEvent.eventTime,
        });

        return businessEvent;
      }),
    );

    const successful = results.filter(
      (result) => result.status === 'fulfilled',
    ).length;
    const failed = results.filter(
      (result) => result.status === 'rejected',
    ).length;

    if (failed > 0) {
      const errors = results
        .filter((result) => result.status === 'rejected')
        .map((result) => {
          const rejection = result as PromiseRejectedResult;
          return rejection.reason instanceof Error
            ? rejection.reason.message
            : 'Unknown error';
        });

      logger.error('Some events failed to process', {
        successful,
        failed,
        errors,
      });

      throw new Error(
        `Failed to process ${failed} out of ${rawEvents.length} events`,
      );
    }

    logger.info('Business processor completed successfully', {
      processed: successful,
      total: rawEvents.length,
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    logger.error('Business processor failed', {
      error: errorMessage,
      stack: error instanceof Error ? error.stack : undefined,
    });
  }
}

export const handler = bootstrap;
