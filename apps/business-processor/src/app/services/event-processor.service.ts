import { createLogger } from '@commerce/logger';

import { EventMapperFactory } from '../mappers';

import type { RawTmfEvent } from '../parser';
import type { BusinessEvent } from '../types/business-event.types';

export class EventProcessorService {
  private readonly logger = createLogger('EventProcessorService');

  processEvent(rawEvent: RawTmfEvent): BusinessEvent {
    try {
      this.logger.info('Mapping raw event', { eventType: rawEvent.eventType });

      const mapper = EventMapperFactory.getMapper(rawEvent.eventType);
      const businessEvent = mapper.map(rawEvent);

      this.logger.info('Event processed successfully', {
        eventType: rawEvent.eventType,
        entityType: businessEvent.entityType,
        entityId: businessEvent.entityId,
      });

      return businessEvent;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error('Failed to process event', {
        error: errorMessage,
        eventType: rawEvent.eventType,
      });
      throw error;
    }
  }
}
