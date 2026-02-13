import { Module } from '@nestjs/common';

import { AuthModule } from '@commerce/auth';
import { ResponseModule } from '@commerce/response';

import { ProductOrderItemController } from './product-order-item.controller';
import { ProductOrderController } from './product-order.controller';
import { ProductOrderUseCasesModule } from '../use-cases/product-order-use-cases.module';

@Module({
  imports: [ProductOrderUseCasesModule, ResponseModule, AuthModule],
  controllers: [ProductOrderController, ProductOrderItemController],
})
export class ProductOrderApiModule {}
