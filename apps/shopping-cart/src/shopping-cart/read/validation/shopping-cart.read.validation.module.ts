import { Module } from '@nestjs/common';

import { ShoppingCartReadBusinessValidationPipe } from './shopping-cart-read-business-validation.pipe';

@Module({
  providers: [ShoppingCartReadBusinessValidationPipe],
  exports: [ShoppingCartReadBusinessValidationPipe],
})
export class ShoppingCartReadValidationModule {}
