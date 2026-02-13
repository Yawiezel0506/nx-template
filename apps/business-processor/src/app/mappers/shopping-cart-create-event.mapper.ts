import { RelatedParty, ShoppingCart } from '@commerce/dtos';

import { AbstractBusinessEventMapper } from './abstract-business-event-mapper';

import type { RawTmfEvent } from '../parser';

const getShoppingCart = (rawEvent: RawTmfEvent): ShoppingCart => {
  const cart = rawEvent.event.shoppingCart;
  if (!cart) {
    throw new Error(`Shopping cart not found in event - ${rawEvent.eventId} `);
  }
  return cart as ShoppingCart;
};

export class ShoppingCartCreateEventMapper extends AbstractBusinessEventMapper {
  protected getProducer(_payload: RawTmfEvent): string {
    return 'sc-ms';
  }

  protected getEntityType(): string {
    return 'shoppingCart';
  }

  protected getEntityId(payload: RawTmfEvent): string {
    return getShoppingCart(payload).id;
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
    const cart = getShoppingCart(payload);
    const relatedParty = cart.relatedParty;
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
      return `Shopping cart created for existing individual - ${individual.id}`;
    }
    if (organization) {
      return `Shopping cart created for existing organization - ${organization.id}`;
    }
    if (customer) {
      return `Shopping cart created for existing customer - ${customer.id}`;
    }
    return 'Shopping cart created for guest';
  }

  protected getRelatedParty(payload: RawTmfEvent): RelatedParty[] | undefined {
    const cart = getShoppingCart(payload);
    return cart.relatedParty;
  }

  protected getRelatedEntities(_payload: RawTmfEvent): unknown[] | undefined {
    return undefined;
  }
}
