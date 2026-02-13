import { Injectable } from '@nestjs/common';

import { BusinessEnrichmentService } from '@commerce/enrichers';
import { CXReqContext } from '@commerce/request';

import { ShoppingCart as ShoppingCartBody } from './db';
import { ProductOfferingEligibilityService } from '../modules/eligibility/product-offering-eligibility.service';
import { ExternalValidationService } from '../modules/external-validation/external-validation.service';
import { CartPricingEngineService } from '../modules/pricing-engine/pricing-engine.service';

@Injectable()
export class ShoppingCart {
  constructor(
    private readonly enrichmentService: BusinessEnrichmentService,
    private readonly pricingEngine: CartPricingEngineService,
    private readonly externalValidationService: ExternalValidationService,
    private readonly eligibilityService: ProductOfferingEligibilityService,
  ) {}
  async process(cxReqContext: CXReqContext, shoppingCart: ShoppingCartBody) {
    // 1. Enrich cart with additional data
    await this.enrichmentService.enrich(cxReqContext, shoppingCart);

    // 2. Check product offering eligibility
    await this.eligibilityService.checkProductOfferingEligibility(
      shoppingCart,
      cxReqContext,
    );

    // 3. External validation
    await this.externalValidationService.validateShoppingCart(
      shoppingCart,
      cxReqContext.getAuthContext(),
    );

    // 4. Price the cart
    await this.pricingEngine.price(shoppingCart, cxReqContext);
  }
}
