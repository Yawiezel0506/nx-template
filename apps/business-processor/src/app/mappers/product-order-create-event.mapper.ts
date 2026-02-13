import { ProductOrder, RelatedParty } from '@commerce/dtos';

import { AbstractBusinessEventMapper } from './abstract-business-event-mapper';

import type { RawTmfEvent } from '../parser';

const getProductOrder = (rawEvent: RawTmfEvent): ProductOrder => {
  const order = rawEvent.event.productOrder;
  if (!order) {
    throw new Error(`Product order not found in event - ${rawEvent.eventId} `);
  }
  return order as ProductOrder;
};

export class ProductOrderCreateEventMapper extends AbstractBusinessEventMapper {
  protected getProducer(_payload: RawTmfEvent): string {
    return 'po-ms';
  }

  protected getEntityType(): string {
    return 'productOrder';
  }

  protected getEntityId(payload: RawTmfEvent): string {
    return getProductOrder(payload).id;
  }

  protected getEntityName(): string | undefined {
    return undefined;
  }

  protected getActionCode(): string {
    return 'create';
  }

  protected getActionMetadata(
    _payload: RawTmfEvent,
  ): Record<string, unknown> | undefined {
    return undefined;
  }

  protected getActionDescription(payload: RawTmfEvent): string {
    const order = getProductOrder(payload);
    const relatedParty = order.relatedParty;
    const individual = relatedParty?.find(
      (p) => p['@referredType'] === 'Individual',
    );
    const organization = relatedParty?.find(
      (p) => p['@referredType'] === 'Organization',
    );
    const customer = relatedParty?.find(
      (p) => p['@referredType'] === 'Customer',
    );

    if (individual) {
      return `Product order created for existing individual - ${individual.id}`;
    }
    if (organization) {
      return `Product order created for existing organization - ${organization.id}`;
    }
    if (customer) {
      return `Product order created for existing customer - ${customer.id}`;
    }
    return 'Product order created for guest';
  }

  protected getRelatedParty(payload: RawTmfEvent): RelatedParty[] | undefined {
    const order = getProductOrder(payload);
    return order.relatedParty;
  }

  protected getRelatedEntities(_payload: RawTmfEvent): unknown[] | undefined {
    return undefined;
  }
}
