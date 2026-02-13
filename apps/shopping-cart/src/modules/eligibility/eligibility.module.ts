import { Module } from '@nestjs/common';

import { ProductOfferingQualificationModule } from '@commerce/connectX-gateway';

import { ProductOfferingEligibilityService } from './product-offering-eligibility.service';
import { ShoppingCartToPoqMapper } from '../../shopping-cart/mappers/shopping-cart-to-poq.mapper';

@Module({
  imports: [ProductOfferingQualificationModule],
  providers: [ProductOfferingEligibilityService, ShoppingCartToPoqMapper],
  exports: [ProductOfferingEligibilityService],
})
export class EligibilityModule {}
