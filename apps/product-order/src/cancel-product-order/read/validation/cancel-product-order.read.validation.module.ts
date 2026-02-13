import { Module } from '@nestjs/common';

import { CancelProductOrderReadBusinessValidationPipe } from './cancel-product-order-read-business-validation.pipe';

@Module({
  providers: [CancelProductOrderReadBusinessValidationPipe],
  exports: [CancelProductOrderReadBusinessValidationPipe],
})
export class CancelProductOrderReadValidationModule {}
