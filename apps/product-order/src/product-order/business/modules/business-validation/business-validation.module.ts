import {
  BillingAccountModule,
  ProductInventoryModule,
  ProductOfferingModule,
  ProductOfferingPriceModule,
  ProductSpecificationModule,
  ResourceModule,
} from '@commerce/connectX-gateway';
import { createBusinessValidationModule } from '@commerce/validators';

import * as Validators from './validators';
import { ProductOrder } from '../../../db';

export const BusinessValidationModule = createBusinessValidationModule({
  requestPayloadType: ProductOrder,
  requestPayloadValidators: [
    Validators.ProductOfferingExistenceValidatorService,
    Validators.ProductOfferingPriceExistenceValidatorService,
    Validators.ProductOrderItemDuplicateIdValidatorService,
    Validators.ProductOrderItemRelationshipValidatorService,
    Validators.ProductInventoryExistenceValidatorService,
    Validators.BillingAccountExistenceValidatorService,
    Validators.ResourceExistenceValidatorService,
    Validators.ProductSpecificationExistenceValidatorService,
    Validators.Tmf622ComplianceValidatorService,
  ],
  requestContextValidators: [],
  modules: [
    BillingAccountModule,
    ProductInventoryModule,
    ProductOfferingModule,
    ProductOfferingPriceModule,
    ProductSpecificationModule,
    ResourceModule,
  ],
});
