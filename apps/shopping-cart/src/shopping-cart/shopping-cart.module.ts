import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { AuthenticationMiddleware, AuthModule } from '@commerce/auth';
import {
  ChannelsModule,
  ProductInventoryModule,
  SequencesModule,
} from '@commerce/connectX-gateway';
import { CommerceDBModule } from '@commerce/db';
import { cxReqContextMiddleware } from '@commerce/request';
import { ResponseModule } from '@commerce/response';

import { CartItemController } from './cart-item/cart-item.controller';
import { ContractResponseModule } from './contract/response';
import { ShoppingCartModelManager, ShoppingCartUnitOfWorkService } from './db';
import { EligibilityModule } from '../modules/eligibility/eligibility.module';
import { ExternalValidationModule } from '../modules/external-validation/external-validation.module';
import { CartPricingEngineModule } from '../modules/pricing-engine/pricing-engine.module';
import { ItemMergeService } from './cart-item/merge/item-merge.service';
import { ShoppingCartCreateService } from './create/shopping-cart.create.service';
import { ShoppingCartDeleteService } from './delete/shopping-cart.delete.service';
import { ShoppingCartDeleteValidationModule as RemoveShoppingCartValidationModule } from './delete/validation/shopping-cart.delete..validation.module';
import { ShoppingCartReadService } from './read/shopping-cart.read.service';
import { ShoppingCartReadValidationModule as ReadShoppingCartValidationModule } from './read/validation/shopping-cart.read.validation.module';
import { ShoppingCart } from './shopping-cart';
import { ShoppingCartController } from './shopping-cart.controller';
import { ShoppingCartUpdateService } from './update/shopping-cart.update.service';
import { BusinessEnrichmentModule } from '../modules/business-enrichment/business-enrichment.module';
import { BusinessValidationModule } from '../modules/business-validation/business-validation.module';
import { OutboxModule } from '../modules/outbox/outbox.module';

@Module({
  imports: [
    ReadShoppingCartValidationModule,
    RemoveShoppingCartValidationModule,
    CommerceDBModule,
    ContractResponseModule,
    EligibilityModule,
    ExternalValidationModule,
    SequencesModule,
    ChannelsModule,
    ProductInventoryModule,
    ResponseModule,
    CartPricingEngineModule,
    AuthModule,
    BusinessValidationModule,
    BusinessEnrichmentModule,
    OutboxModule,
  ],
  controllers: [ShoppingCartController, CartItemController],
  providers: [
    ShoppingCartCreateService,
    ShoppingCartReadService,
    ShoppingCartUpdateService,
    ShoppingCartDeleteService,
    ItemMergeService,
    ShoppingCart,
    ShoppingCartModelManager,
    ShoppingCartUnitOfWorkService,
  ],
})
export class ShoppingCartModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthenticationMiddleware, cxReqContextMiddleware)
      .forRoutes(ShoppingCartController, CartItemController);
  }
}
