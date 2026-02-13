import { RelatedParty } from '@commerce/dtos';

import type { RawTmfEvent } from '../parser';
import type { BusinessEvent } from '../types/business-event.types';

export abstract class AbstractBusinessEventMapper {
  map(payload: RawTmfEvent): BusinessEvent {
    return {
      eventId: this.getEventId(payload),
      eventTime: this.getEventTime(payload),
      entityType: this.getEntityType(payload),
      entityId: this.getEntityId(payload),
      entityName: this.getEntityName(payload),
      actionCode: this.getActionCode(payload),
      actionMetadata: this.getActionMetadata(payload),
      actionDescription: this.getActionDescription(payload),
      channelId: this.getChannelId(payload),
      channelName: this.getChannelName(payload),
      tokenType: this.getTokenType(payload),
      principalId: this.getPrincipalId(payload),
      principalName: this.getPrincipalName(payload),
      bsnsUnit: this.getBsnsUnit(payload),
      tenantId: this.getTenantId(payload),
      relatedParty: this.getRelatedParty(payload),
      relatedEntities: this.getRelatedEntities(payload),
      eventSource: this.getEventSource(),
      producer: this.getProducer(payload),
      domain: this.getDomain(payload),
    };
  }

  protected getEventSource(): string {
    return 'tmf-event';
  }

  protected getDomain(payload: RawTmfEvent): string | undefined {
    return payload.context?.domain;
  }

  protected getEventId(payload: RawTmfEvent): string {
    return payload.eventId;
  }

  protected getEventTime(payload: RawTmfEvent): number {
    const date = new Date(payload.eventTime);
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    const hours = String(date.getUTCHours()).padStart(2, '0');
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    const seconds = String(date.getUTCSeconds()).padStart(2, '0');
    return parseInt(`${year}${month}${day}${hours}${minutes}${seconds}`, 10);
  }

  protected getChannelId(payload: RawTmfEvent): string | undefined {
    return payload.event?.auditMetadata?.channelId;
  }

  protected getChannelName(_payload: RawTmfEvent): string | undefined {
    return undefined;
  }

  protected getTokenType(payload: RawTmfEvent): string | undefined {
    return payload.event?.auditMetadata?.callerType;
  }

  protected getPrincipalId(payload: RawTmfEvent): string | undefined {
    return payload.event?.auditMetadata?.principalId;
  }

  protected getPrincipalName(payload: RawTmfEvent): string {
    return payload.event?.auditMetadata?.principalName ?? '<missing>';
  }

  protected getBsnsUnit(_payload: RawTmfEvent): string | undefined {
    return undefined;
  }

  protected getTenantId(payload: RawTmfEvent): string {
    return payload.tenantId;
  }

  protected abstract getProducer(payload: RawTmfEvent): string;
  protected abstract getEntityType(payload: RawTmfEvent): string;
  protected abstract getEntityId(payload: RawTmfEvent): string;
  protected abstract getEntityName(payload: RawTmfEvent): string | undefined;
  protected abstract getActionCode(payload: RawTmfEvent): string;
  protected abstract getActionMetadata(
    payload: RawTmfEvent,
  ): Record<string, unknown> | undefined;
  protected abstract getActionDescription(payload: RawTmfEvent): string;
  protected abstract getRelatedParty(
    payload: RawTmfEvent,
  ): RelatedParty[] | undefined;
  protected abstract getRelatedEntities(
    payload: RawTmfEvent,
  ): unknown[] | undefined;
}
