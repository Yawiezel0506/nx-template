import {
  BillingAccountModule,
  ChannelsModule,
  ProductInventoryModule,
  ProductOfferingModule,
  ProductOfferingPriceModule,
  ProductSpecificationModule,
  ResourceModule,
} from '@commerce/connectX-gateway';
import { createBusinessValidationModule } from '@commerce/validators';

import * as Validators from './validators';
import { ShoppingCart } from '../../shopping-cart/db';

export const BusinessValidationModule = createBusinessValidationModule({
  requestPayloadType: ShoppingCart,
  requestPayloadValidators: [
    Validators.Tmf663ComplianceValidatorService,
    Validators.ProductOfferingExistenceValidatorService,
    Validators.ReactivateAccountCartValidatorService,
    Validators.ProductOfferingPriceExistenceValidatorService,
    Validators.CartItemDuplicateIdValidatorService,
    Validators.CartItemRelationshipValidatorService,
    Validators.ProductInventoryExistenceValidatorService,
    Validators.BillingAccountExistenceValidatorService,
    Validators.ResourceExistenceValidatorService,
    Validators.ProductSpecificationExistenceValidatorService,
  ],
  requestContextValidators: [Validators.ChannelExistenceValidatorService],
  modules: [
    BillingAccountModule,
    ChannelsModule,
    ProductInventoryModule,
    ProductOfferingModule,
    ProductOfferingPriceModule,
    ProductSpecificationModule,
    ResourceModule,
  ],
});
