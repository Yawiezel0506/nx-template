import { Injectable } from '@nestjs/common';

import { CXReqContext } from '@commerce/request';
import { BusinessValidationService } from '@commerce/validators';

import { ProductOrder as ProductOrderDomain } from '../db';
import { ExternalValidationService } from './modules/external-validation/external-validation.service';

@Injectable()
export class ProductOrderValidator {
  constructor(
    private readonly businessValidationService: BusinessValidationService,
    private readonly externalValidationService: ExternalValidationService,
  ) {}

  async validate(
    cxReqContext: CXReqContext,
    productOrder: ProductOrderDomain,
  ): Promise<void> {
    await this.businessValidationService.validate(cxReqContext, productOrder);

    await this.externalValidationService.validateProductOrder(
      productOrder,
      cxReqContext.getAuthContext(),
    );
  }
}
