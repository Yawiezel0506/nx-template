import { SNSEvent } from 'aws-lambda';

import { createLogger } from '@commerce/logger';

import { SHOPPING_CART_CREATE_EVENT } from './local-events';
import { bootstrap } from './main';

const logger = createLogger('BusinessProcessor');

async function main(): Promise<void> {
  try {
    logger.info('Starting business processor in local mode');

    const eventMessage = SHOPPING_CART_CREATE_EVENT;

    const mockSNSEvent: SNSEvent = {
      Records: [
        {
          EventVersion: '1.0',
          EventSubscriptionArn:
            'arn:aws:sns:us-east-1:123456789012:business-events:subscription-id',
          EventSource: 'aws:sns',
          Sns: {
            Type: 'Notification',
            MessageId: '868d7471-c421-44e6-8622-72ec5174a126',
            TopicArn: 'arn:aws:sns:us-east-1:123456789012:business-events',
            Subject: eventMessage.eventType,
            MessageAttributes: {},
            Message: JSON.stringify(eventMessage),
            Timestamp: new Date().toISOString(),
            SignatureVersion: '1',
            Signature: 'example-signature',
            SigningCertUrl: 'https://sns.us-east-1.amazonaws.com/cert.pem',
            UnsubscribeUrl: 'https://sns.us-east-1.amazonaws.com/unsubscribe',
          },
        },
      ],
    };

    await bootstrap(mockSNSEvent);

    logger.info('Business processor completed successfully');
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error';
    logger.error('Business processor failed', {
      error: errorMessage,
      stack: error instanceof Error ? error.stack : undefined,
    });
    process.exit(1);
  }
}

void main();

//TODO consider "catch configuration"
