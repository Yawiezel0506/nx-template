import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ProductOfferingPriceClient } from '@commerce/connectX-gateway';
import { ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

@Injectable()
export class ProductOfferingPriceExistenceValidatorService implements IRequestPayloadValidator<ProductOrder> {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productOfferingPriceClient: ProductOfferingPriceClient,
  ) {
    this.logger = createLogger(
      ProductOfferingPriceExistenceValidatorService.name,
    );
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (!requestPayload.productOrderItem?.length) return;

    const uniqueIds = new Set<string>();
    const uniqueHrefs = new Set<string>();

    const extractPrices = (items: ProductOrderItem[]): void => {
      items.forEach((item) => {
        // Check itemPrice[]
        if (item.itemPrice?.length) {
          item.itemPrice.forEach((price) => {
            const priceRef = price.productOfferingPrice;
            if (priceRef?.id) uniqueIds.add(priceRef.id);
            if (priceRef?.href) uniqueHrefs.add(priceRef.href);
          });
        }

        // Check itemTotalPrice[]
        if (item.itemTotalPrice?.length) {
          item.itemTotalPrice.forEach((price) => {
            const priceRef = price.productOfferingPrice;
            if (priceRef?.id) uniqueIds.add(priceRef.id);
            if (priceRef?.href) uniqueHrefs.add(priceRef.href);
          });
        }

        // Check product.productPrice[]
        if (item.product?.productPrice?.length) {
          item.product.productPrice.forEach((price) => {
            const priceRef = price.productOfferingPrice;
            if (priceRef?.id) uniqueIds.add(priceRef.id);
            if (priceRef?.href) uniqueHrefs.add(priceRef.href);
          });
        }

        if (item.productOrderItem?.length) {
          extractPrices(item.productOrderItem);
        }
      });
    };

    extractPrices(requestPayload.productOrderItem);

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
      await this.productOfferingPriceClient.getProductOfferingPriceById(
        authContext,
        id,
      );
    } catch (error) {
      handleValidationError(error, 'product-offering-price', id);
    }
  }

  private async validateByHref(
    authContext: BaseAuthContext,
    href: string,
  ): Promise<void> {
    try {
      await this.productOfferingPriceClient.getProductOfferingPriceByHref(
        authContext,
        href,
      );
    } catch (error) {
      handleValidationError(error, 'product-offering-price', href);
    }
  }
}
