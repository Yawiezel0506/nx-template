import {
  ProductOfferingModule,
  ProductOfferingPriceModule,
} from '@commerce/connectX-gateway';
import { ProductOrder } from '@commerce/dtos';
import { createBusinessEnrichmentModule } from '@commerce/enrichers';

import {
  ProductOfferingHrefEnricherService,
  ProductPriceTaxEnricherService,
} from './enrichers';

export const BusinessEnrichmentModule = createBusinessEnrichmentModule({
  requestPayloadType: ProductOrder,
  enrichers: [
    ProductOfferingHrefEnricherService,
    ProductPriceTaxEnricherService,
  ],
  modules: [ProductOfferingModule, ProductOfferingPriceModule],
});
