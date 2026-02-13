import { ProductOfferingModule } from '@commerce/connectX-gateway';
import { createBusinessEnrichmentModule } from '@commerce/enrichers';

import { ProductOfferingHrefEnricherService } from './enrichers';
import { ShoppingCart } from '../../shopping-cart/db';

export const BusinessEnrichmentModule = createBusinessEnrichmentModule({
  requestPayloadType: ShoppingCart,
  enrichers: [ProductOfferingHrefEnricherService],
  modules: [ProductOfferingModule],
});
