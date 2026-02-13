import { Module } from '@nestjs/common';

import { ShoppingCartModule } from '@commerce/connectX-gateway';
import { CommerceDBModule } from '@commerce/db';

import { AcknowledgeProductOrderUseCase } from './acknowledge-product-order/acknowledge-product-order.usecase';
import { AddProductOrderItemUseCase } from './add-product-order-item/add-product-order-item.usecase';
import { CartValidator } from './create-product-order-from-cart/cart.validator';
import { CreateProductOrderFromCartUseCase } from './create-product-order-from-cart/create-product-order-from-cart.usecase';
import { DeleteProductOrderUseCase } from './delete-product-order/delete-product-order.usecase';
import { GetProductOrderByFiltersUseCase } from './get-product-order-by-filters/get-product-order-by-filters.usecase';
import { GetProductOrderByIdUseCase } from './get-product-order-by-id/get-product-order-by-id.usecase';
import { RemoveProductOrderItemUseCase } from './remove-product-order-item/remove-product-order-item.usecase';
import { UpdateProductOrderUseCase } from './update-product-order/update-product-order.usecase';
import { UpdateProductOrderItemUseCase } from './update-product-order-item/update-product-order-item.usecase';
import { OutboxModule } from '../business/modules/outbox/outbox.module';
import { ProductOrderBusinessModule } from '../business/product-order-business.module';
import { ContractResponseModule } from '../contract/response';
import { ProductOrderDBModule } from '../db';

@Module({
  imports: [
    ProductOrderBusinessModule,
    ProductOrderDBModule,
    CommerceDBModule,
    ContractResponseModule,
    OutboxModule,
    ShoppingCartModule,
  ],
  providers: [
    AcknowledgeProductOrderUseCase,
    CreateProductOrderFromCartUseCase,
    UpdateProductOrderUseCase,
    GetProductOrderByIdUseCase,
    GetProductOrderByFiltersUseCase,
    DeleteProductOrderUseCase,
    AddProductOrderItemUseCase,
    RemoveProductOrderItemUseCase,
    UpdateProductOrderItemUseCase,
    CartValidator,
  ],
  exports: [
    AcknowledgeProductOrderUseCase,
    CreateProductOrderFromCartUseCase,
    UpdateProductOrderUseCase,
    GetProductOrderByIdUseCase,
    GetProductOrderByFiltersUseCase,
    DeleteProductOrderUseCase,
    AddProductOrderItemUseCase,
    RemoveProductOrderItemUseCase,
    UpdateProductOrderItemUseCase,
  ],
})
export class ProductOrderUseCasesModule {}
