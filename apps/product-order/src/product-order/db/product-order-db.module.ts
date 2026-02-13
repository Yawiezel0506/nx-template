import { Module } from '@nestjs/common';

import { CommerceDBModule } from '@commerce/db';

import { ProductOrderModelManager } from './product-order-model-manager.service';
import { ProductOrderPersistenceService } from './product-order-persistence.service';

@Module({
  imports: [CommerceDBModule],
  providers: [ProductOrderModelManager, ProductOrderPersistenceService],
  exports: [ProductOrderModelManager, ProductOrderPersistenceService],
})
export class ProductOrderDBModule {}
