import { Module } from '@nestjs/common';

import { ProductOfferingModule } from '@commerce/connectX-gateway';

import { TaxInclusivityIdentifierService } from './tax-inclusivity-identifier.service';

@Module({
  imports: [ProductOfferingModule],
  providers: [TaxInclusivityIdentifierService],
  exports: [TaxInclusivityIdentifierService],
})
export class TaxInclusivityModule {}
