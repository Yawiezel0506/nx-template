import { RelatedParty } from '@commerce/dtos';

export interface BusinessEvent {
  eventId: string;
  eventTime: number;
  entityType: string;
  entityId: string;
  entityName: string | undefined;
  actionCode: string;
  actionMetadata: Record<string, unknown> | undefined;
  actionDescription: string;
  channelId: string | undefined;
  channelName: string | undefined;
  tokenType: string | undefined;
  principalId: string | undefined;
  principalName: string;
  bsnsUnit: string | undefined;
  tenantId: string;
  relatedParty: RelatedParty[] | undefined;
  relatedEntities: unknown[] | undefined;
  eventSource: string;
  producer: string;
  domain: string | undefined;
}
