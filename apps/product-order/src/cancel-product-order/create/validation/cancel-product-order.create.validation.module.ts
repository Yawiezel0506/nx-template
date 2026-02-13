import { Module } from '@nestjs/common';

import { CancelProductOrderCreateBusinessValidationPipe } from './cancel-product-order-create-business-validation.pipe';

@Module({
  providers: [CancelProductOrderCreateBusinessValidationPipe],
  exports: [CancelProductOrderCreateBusinessValidationPipe],
})
export class CancelProductOrderCreateValidationModule {}
