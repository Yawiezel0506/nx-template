import { BadRequestException, Injectable } from '@nestjs/common';

import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ITEM_ACTION, ProductOrder, ProductOrderItem } from '@commerce/dtos';
import { IRequestPayloadEnricher } from '@commerce/enrichers';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';

@Injectable()
export class ProductOfferingHrefEnricherService implements IRequestPayloadEnricher<ProductOrder> {
  private readonly logger: CommerceLogger;
  constructor(private readonly productOfferingClient: ProductOfferingClient) {
    this.logger = createLogger(ProductOfferingHrefEnricherService.name);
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
        this.enrichItemProductOfferingHref(requestContext, item),
      ),
    );
  }

  private async enrichItemProductOfferingHref(
    requestContext: CXReqContext,
    item: ProductOrderItem,
  ): Promise<void> {
    if (item.action !== ITEM_ACTION.ADD && item.action !== ITEM_ACTION.MODIFY)
      return;

    const itemProductOffering =
      item.productOffering || item.product?.productOffering;
    if (!itemProductOffering || !itemProductOffering.id) return;

    // Skip if href already exists
    if (itemProductOffering.href) return;
    try {
      const productOfferingData =
        await this.productOfferingClient.getProductOfferingByRef(
          requestContext.getAuthContext(),
          itemProductOffering,
        );
      itemProductOffering.href = productOfferingData.href;
    } catch (error: unknown) {
      this.logger.error(
        `Failed to fetch product offering with id '${itemProductOffering.id}' to enrich href.`,
        { error },
      );
      throw new BadRequestException(
        `Failed to fetch product offering with id '${itemProductOffering.id}'`,
      );
    }
  }
}
