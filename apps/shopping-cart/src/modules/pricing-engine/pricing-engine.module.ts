import { Module } from '@nestjs/common';

import {
  ProductInventoryModule,
  ProductOfferingModule,
  ProductOfferingPriceModule,
} from '@commerce/connectX-gateway';

import {
  AddItemPricingService,
  DeleteItemPricingService,
  ItemPricerFactory,
} from './item-pricers';
import { OutputCharacteristicService } from './output-characteristics';
import { PopEvaluationModule } from './pop-evaluation/pop-evaluation.module';
import { CartPricingEngineService } from './pricing-engine.service';
import { CartPriceToProductPriceMapper } from './pricing-mapping/cart-price-to-product-price.mapper';
import { PiToCartPriceMapper } from './pricing-mapping/pi-to-cart-price.mapper';
import { PopAlterationToCartAlterationMapper } from './pricing-mapping/pop-alteration-to-cart-alteration.mapper';
import { PopToCartPriceMapper } from './pricing-mapping/pop-to-cart-price.mapper';
import { ProductPriceToItemPriceMapper } from './pricing-mapping/product-price-to-item-price.mapper';
import { CartAlterationProcessorService } from './pricing-totalizing/cart-alteration-processor.service';
import { CartPriceTypeTotalizer } from './pricing-totalizing/cart-price-type-totalizer.service';
import { CartQuantityMultiplierService } from './pricing-totalizing/cart-quantity-multiplier.service';
import { CartTotalizerService } from './pricing-totalizing/cart-totalizer.service';
import {
  AddItemPopFilterStrategy,
  DefaultPopFilterStrategy,
  DeleteItemPopFilterStrategy,
  PopFilterStrategyFactory,
} from './strategies';
import { ContextModule } from '../context/context.module';
import { CartUpfrontTotalizer } from './pricing-totalizing/cart-upfront-totalizer.service';
import { ReactivateAccountPricingService } from './reactivate-pricer';

@Module({
  providers: [
    CartPricingEngineService,
    ReactivateAccountPricingService,
    CartTotalizerService,
    CartPriceTypeTotalizer,
    CartUpfrontTotalizer,
    CartAlterationProcessorService,
    CartQuantityMultiplierService,
    OutputCharacteristicService,
    CartPriceToProductPriceMapper,
    PiToCartPriceMapper,
    ProductPriceToItemPriceMapper,
    PopToCartPriceMapper,
    PopAlterationToCartAlterationMapper,
    // Item Pricer services (main pricing orchestrators)
    AddItemPricingService,
    DeleteItemPricingService,
    ItemPricerFactory,
    // Strategy pattern implementations (used by pricers)
    AddItemPopFilterStrategy,
    DeleteItemPopFilterStrategy,
    DefaultPopFilterStrategy,
    PopFilterStrategyFactory,
  ],
  imports: [
    ContextModule,
    PopEvaluationModule,
    ProductInventoryModule,
    ProductOfferingModule,
    ProductOfferingPriceModule,
  ],
  exports: [CartPricingEngineService],
})
export class CartPricingEngineModule {}
