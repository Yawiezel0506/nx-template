import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { ProductOfferingClient } from '@commerce/connectX-gateway';
import { ProductOffering } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { ProductOrder, ProductOrderItem } from '../../../../db';

@Injectable()
export class TaxInclusivityIdentifierService {
  private readonly logger: CommerceLogger;

  constructor(private readonly productOfferingClient: ProductOfferingClient) {
    this.logger = createLogger(TaxInclusivityIdentifierService.name);
  }

  /**
   * Identifies and sets isInclusive on all itemPrice entries for each order item.
   * The isInclusive value is determined from the ProductOffering's TaxInclusive characteristic.
   */
  async identify(
    productOrder: ProductOrder,
    authContext: BaseAuthContext,
  ): Promise<void> {
    if (!productOrder.productOrderItem?.length) {
      return;
    }

    await Promise.all(
      productOrder.productOrderItem.map((item) =>
        this.identifyForItem(item, authContext),
      ),
    );
  }

  private async identifyForItem(
    item: ProductOrderItem,
    authContext: BaseAuthContext,
  ): Promise<void> {
    if (!item.itemPrice?.length) {
      return;
    }

    const isInclusive = await this.determineIsInclusive(item, authContext);

    item.itemPrice.forEach((price) => {
      price.isInclusive = isInclusive;
    });

    this.logger.debug('Set isInclusive on itemPrice', {
      itemId: item.id,
      isInclusive,
      priceCount: item.itemPrice.length,
    });
  }

  private async determineIsInclusive(
    item: ProductOrderItem,
    authContext: BaseAuthContext,
  ): Promise<boolean> {
    const productOfferingRef =
      item.productOffering || item.product?.productOffering;

    if (!productOfferingRef?.id) {
      this.logger.debug(
        'No product offering reference found for item, defaulting to tax-exclusive',
        { itemId: item.id },
      );
      return false;
    }

    try {
      const productOffering =
        await this.productOfferingClient.getProductOfferingByRef(
          authContext,
          productOfferingRef,
        );

      return this.checkTaxInclusiveCharacteristic(productOffering);
    } catch (error) {
      this.logger.error(
        `Failed to fetch product offering for tax inclusivity check, defaulting to tax-exclusive`,
        {
          itemId: item.id,
          productOfferingId: productOfferingRef.id,
          error,
        },
      );
      return false;
    }
  }

  private checkTaxInclusiveCharacteristic(
    productOffering: ProductOffering,
  ): boolean {
    const characteristics = productOffering.productOfferingCharacteristic;

    if (!characteristics?.length) {
      return false;
    }

    const taxInclusiveChar = characteristics.find(
      (char) => char.name === 'TaxInclusive',
    );

    if (!taxInclusiveChar?.productOfferingCharacteristicValue?.length) {
      return false;
    }

    const value = taxInclusiveChar.productOfferingCharacteristicValue[0];
    return value?.value === true;
  }
}
