import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { BillingAccountClient } from '@commerce/connectX-gateway';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

import { ShoppingCart } from '../../../shopping-cart/db';

@Injectable()
export class BillingAccountExistenceValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  private readonly logger: CommerceLogger;

  constructor(private readonly billingAccountClient: BillingAccountClient) {
    this.logger = createLogger(BillingAccountExistenceValidatorService.name);
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem?.length) return;

    const uniqueIds = new Set<string>();

    requestPayload.cartItem.forEach((item) => {
      if (item.product?.billingAccount?.id) {
        uniqueIds.add(item.product.billingAccount.id);
      }
    });

    const authContext = requestContext.getAuthContext();
    const promises = Array.from(uniqueIds).map((id) =>
      this.validateBillingAccount(authContext, id),
    );

    await Promise.all(promises);
  }

  private async validateBillingAccount(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<void> {
    try {
      await this.billingAccountClient.getBillingAccountById(authContext, id);
    } catch (error) {
      handleValidationError(error, 'billing-account', id);
    }
  }
}
