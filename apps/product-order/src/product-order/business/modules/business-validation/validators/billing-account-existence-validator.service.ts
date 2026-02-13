import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { BillingAccountClient } from '@commerce/connectX-gateway';
import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

@Injectable()
export class BillingAccountExistenceValidatorService implements IRequestPayloadValidator<ProductOrder> {
  private readonly logger: CommerceLogger;

  constructor(private readonly billingAccountClient: BillingAccountClient) {
    this.logger = createLogger(BillingAccountExistenceValidatorService.name);
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (!requestPayload.productOrderItem?.length) return;

    const uniqueIds = new Set<string>();

    const extractBillingAccounts = (items: ProductOrderItem[]): void => {
      items.forEach((item) => {
        // Product Order: billingAccount is direct field on item
        if (item.billingAccount?.id) {
          uniqueIds.add(item.billingAccount.id);
        }

        if (item.product?.billingAccount?.id) {
          uniqueIds.add(item.product.billingAccount.id);
        }

        if (item.productOrderItem?.length) {
          extractBillingAccounts(item.productOrderItem);
        }
      });
    };

    extractBillingAccounts(requestPayload.productOrderItem);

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
