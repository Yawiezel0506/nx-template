import { AbstractBusinessEventMapper } from './abstract-business-event-mapper';
import { ProductOrderCreateEventMapper } from './product-order-create-event.mapper';
import { ShoppingCartCreateEventMapper } from './shopping-cart-create-event.mapper';

const REGISTRY: Record<string, () => AbstractBusinessEventMapper> = {
  ShoppingCartCreateEvent: () => new ShoppingCartCreateEventMapper(),
  ProductOrderCreateEvent: () => new ProductOrderCreateEventMapper(),
};

export const EventMapperFactory = {
  getMapper(eventType: string): AbstractBusinessEventMapper {
    const factory = REGISTRY[eventType];
    if (!factory) {
      throw new Error(`Unsupported event type: ${eventType}`);
    }
    return factory();
  },
};
