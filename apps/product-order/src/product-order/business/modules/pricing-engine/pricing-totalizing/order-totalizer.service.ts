import { Injectable } from '@nestjs/common';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { TotalizersManager } from '@commerce/pricing-engine';

import { OrderPriceTypeTotalizer } from './order-price-type-totalizer.service';
import { OrderUpfrontTotalizer } from './order-upfront-totalizer.service';
import { OrderPrice } from '../../../../db';
// CommercePrice is a type alias for OrderPrice in this context
type CommercePrice = OrderPrice;

@Injectable()
export class OrderTotalizerService {
  private readonly logger: CommerceLogger;
  private readonly itemTotalizerManager: TotalizersManager<OrderPrice>;
  private readonly orderTotalizerManager: TotalizersManager<OrderPrice>;

  constructor(
    private readonly orderPriceTypeTotalizer: OrderPriceTypeTotalizer,
    private readonly orderUpfrontTotalizer: OrderUpfrontTotalizer,
  ) {
    this.logger = createLogger(this.constructor.name);
    this.itemTotalizerManager = new TotalizersManager<OrderPrice>();
    this.orderTotalizerManager = new TotalizersManager<OrderPrice>();
    this.registerTotalizers();
  }

  private registerTotalizers(): void {
    this.itemTotalizerManager.register(this.orderPriceTypeTotalizer);
    this.itemTotalizerManager.register(this.orderUpfrontTotalizer);
    this.orderTotalizerManager.register(this.orderPriceTypeTotalizer);
    this.orderTotalizerManager.register(this.orderUpfrontTotalizer);

    this.logger.info('Order totalizers registered successfully');
  }

  totalizeItem(itemPrices: CommercePrice[]): CommercePrice[] {
    return this.itemTotalizerManager.totalize(itemPrices);
  }

  totalizeOrder(orderPrices: CommercePrice[]): CommercePrice[] {
    return this.orderTotalizerManager.totalize(orderPrices);
  }
}
