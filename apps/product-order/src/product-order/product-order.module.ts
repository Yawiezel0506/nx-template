import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { AuthenticationMiddleware, AuthModule } from '@commerce/auth';
import { cxReqContextMiddleware } from '@commerce/request';

import { ProductOrderApiModule } from './api/product-order-api.module';
import { ProductOrderItemController } from './api/product-order-item.controller';
import { ProductOrderController } from './api/product-order.controller';
import { CancelProductOrderModule } from '../cancel-product-order/cancel-product-order.module';

@Module({
  imports: [ProductOrderApiModule, CancelProductOrderModule, AuthModule],
})
export class ProductOrderModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthenticationMiddleware, cxReqContextMiddleware)
      .forRoutes(ProductOrderController, ProductOrderItemController);
  }
}
