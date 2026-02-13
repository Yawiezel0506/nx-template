import { Module } from '@nestjs/common';

import { ShoppingCartDeleteBusinessValidationPipe } from './shopping-cart-delete-business-validation.pipe';

@Module({
  providers: [ShoppingCartDeleteBusinessValidationPipe],
  exports: [ShoppingCartDeleteBusinessValidationPipe],
})
export class ShoppingCartDeleteValidationModule {}
