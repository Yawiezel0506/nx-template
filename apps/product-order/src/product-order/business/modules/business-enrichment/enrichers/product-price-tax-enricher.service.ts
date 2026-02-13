import { BadRequestException, Injectable } from '@nestjs/common';

import { ProductOfferingPriceClient } from '@commerce/connectX-gateway';
import {
  ITEM_ACTION,
  ProductOrder,
  ProductOrderItem,
  ProductOrderProductPrice,
} from '@commerce/dtos';
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';

@Injectable()
export class ProductPriceTaxEnricherService implements IRequestPayloadEnricher<ProductOrder> {
  private readonly logger: CommerceLogger;
  constructor(
    private readonly productOfferingPriceClient: ProductOfferingPriceClient,
  ) {
    this.logger = createLogger(ProductPriceTaxEnricherService.name);
  }

  async enrich(
    requestContext: CXReqContext,
    productOrder: ProductOrder,
  ): Promise<void> {
    if (
      !productOrder.productOrderItem ||
      productOrder.productOrderItem.length === 0
    )
      return;

    await Promise.all(
      productOrder.productOrderItem.map((item) =>
        this.enrichItemProductPriceTax(requestContext, item),
      ),
    );
  }

  private async enrichItemProductPriceTax(
    requestContext: CXReqContext,
    item: ProductOrderItem,
  ): Promise<void> {
    if (item.action !== ITEM_ACTION.ADD && item.action !== ITEM_ACTION.MODIFY)
      return;

    if (!item.product?.productPrice || item.product.productPrice.length === 0)
      return;

    await Promise.all(
      item.product.productPrice.map((productPrice) =>
        this.enrichProductPriceTax(requestContext, productPrice),
      ),
    );
  }

  private async enrichProductPriceTax(
    requestContext: CXReqContext,
    productPrice: ProductOrderProductPrice,
  ): Promise<void> {
    // Skip if price doesn't exist
    if (!productPrice.price) {
      this.logger.debug('Skipping tax enrichment: price does not exist');
      return;
    }

    // Skip if no productOfferingPrice reference
    if (!productPrice.productOfferingPrice?.id) {
      this.logger.debug(
        'Skipping tax enrichment: no productOfferingPrice reference',
      );
      return;
    }

    // Skip if tax already exists (enrichment will populate it from ProductOfferingPrice if missing)
    const existingTax = productPrice.price.tax;
    if (existingTax && existingTax.length > 0) {
      this.logger.debug('Tax already exists in price, skipping enrichment', {
        productOfferingPriceId: productPrice.productOfferingPrice.id,
        taxItemsCount: existingTax.length,
      });
      return;
    }

    try {
      this.logger.debug('Fetching ProductOfferingPrice to enrich tax', {
        productOfferingPriceId: productPrice.productOfferingPrice.id,
      });

      const productOfferingPriceData =
        await this.productOfferingPriceClient.getProductOfferingPriceById(
          requestContext.getAuthContext(),
          productPrice.productOfferingPrice.id,
        );

      // Copy tax from ProductOfferingPrice to ProductPrice.price.tax
      if (
        productOfferingPriceData.tax &&
        productOfferingPriceData.tax.length > 0
      ) {
        productPrice.price.tax = productOfferingPriceData.tax;
        this.logger.debug('Tax enriched from ProductOfferingPrice', {
          productOfferingPriceId: productPrice.productOfferingPrice.id,
          taxItemsCount: productOfferingPriceData.tax.length,
        });
      } else {
        this.logger.debug('ProductOfferingPrice has no tax to enrich', {
          productOfferingPriceId: productPrice.productOfferingPrice.id,
        });
      }
    } catch (error: unknown) {
      this.logger.error(
        `Failed to fetch product offering price with id '${productPrice.productOfferingPrice.id}' to enrich tax.`,
        { error },
      );
      throw new BadRequestException(
        `Failed to fetch product offering price with id '${productPrice.productOfferingPrice.id}'`,
      );
    }
  }
}
