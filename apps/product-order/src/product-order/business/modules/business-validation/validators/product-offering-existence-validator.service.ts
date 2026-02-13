import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

@Injectable()
export class ProductOfferingExistenceValidatorService implements IRequestPayloadValidator<ProductOrder> {
  private readonly logger: CommerceLogger;

  constructor(private readonly productOfferingClient: ProductOfferingClient) {
    this.logger = createLogger(ProductOfferingExistenceValidatorService.name);
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (!requestPayload.productOrderItem?.length) return;

    const uniqueIds = new Set<string>();
    const uniqueHrefs = new Set<string>();

    const extractOfferings = (items: ProductOrderItem[]): void => {
      items.forEach((item) => {
        const offering = item.productOffering;
        if (offering?.id) uniqueIds.add(offering.id);
        if (offering?.href) uniqueHrefs.add(offering.href);

        if (item.productOrderItem?.length) {
          extractOfferings(item.productOrderItem);
        }
      });
    };

    extractOfferings(requestPayload.productOrderItem);

    const authContext = requestContext.getAuthContext();
    const promises = [
      ...Array.from(uniqueIds).map((id) => this.validateById(authContext, id)),
      ...Array.from(uniqueHrefs).map((href) =>
        this.validateByHref(authContext, href),
      ),
    ];

    await Promise.all(promises);
  }

  private async validateById(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<void> {
    try {
      await this.productOfferingClient.getProductOfferingById(authContext, id);
    } catch (error) {
      handleValidationError(error, 'product-offering', id);
    }
  }

  private async validateByHref(
    authContext: BaseAuthContext,
    href: string,
  ): Promise<void> {
    try {
      await this.productOfferingClient.getProductOfferingByHref(
        authContext,
        href,
      );
    } catch (error) {
      handleValidationError(error, 'product-offering', href);
    }
  }
}
