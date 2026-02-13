import { RelatedParty } from '@commerce/dtos';

export interface EventResponseDto {
  eventId: string;
  eventTime: string;
  entityType: string;
  entityId: string;
  entityName?: string;
  actionCode: string;
  actionMetadata?: Record<string, unknown>;
  actionDescription: string;
  channelId?: string;
  channelName?: string;
  tokenType?: string;
  principalId?: string;
  principalName: string;
  bsnsUnit?: string;
  tenantId: string;
  eventSource: string;
  producer: string;
  domain?: string;
  relatedParty?: RelatedParty[];
  relatedEntities?: unknown[];
}
