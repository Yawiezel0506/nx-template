import { SNSEvent } from 'aws-lambda';

import { createLogger } from '@commerce/logger';

import { rawTmfEventSchema } from './raw-tmf-event.schema';
import { SnsTmfParseError } from './sns-tmf-parse-error';

import type { RawTmfEvent } from './raw-tmf-event.schema';

const logger = createLogger('SnsTmfParser');

export const parseSnsEvent = (snsEvent: SNSEvent): RawTmfEvent[] => {
  const out: RawTmfEvent[] = [];

  for (let i = 0; i < snsEvent.Records.length; i += 1) {
    const record = snsEvent.Records[i];
    const sns = record.Sns;
    const messageId = sns.MessageId;
    const subject = sns.Subject;

    let parsed: unknown;
    try {
      parsed = JSON.parse(sns.Message);
    } catch (e) {
      logger.error('SNS TMF parse failed', {
        phase: 'json',
        messageId,
        subject,
        cause: e instanceof Error ? e.message : String(e),
      });
      throw new SnsTmfParseError('json', messageId, subject, e);
    }

    const result = rawTmfEventSchema.safeParse(parsed);
    if (!result.success) {
      const validationErrors = result.error.flatten();
      logger.error('SNS TMF parse failed', {
        phase: 'validation',
        messageId,
        subject,
        validationErrors,
      });
      throw new SnsTmfParseError(
        'validation',
        messageId,
        subject,
        undefined,
        validationErrors,
      );
    }

    out.push(result.data);
  }

  return out;
};
