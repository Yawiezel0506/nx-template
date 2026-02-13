import { Injectable } from '@nestjs/common';

import { TaxGatewayPrice, TaxGatewayResultPrice } from '@commerce/dtos';
import { Money } from '@commerce/entities';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { OrderPriceWithQuantity } from './tax-price-extractor.service';
import { OrderPrice, ProductOrderPrice } from '../../../../db';

@Injectable()
export class TaxGatewayPriceConverterService {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(TaxGatewayPriceConverterService.name);
  }

  /**
   * Converts OrderPrice references to tax gateway format for tax engine.
   */
  convertToTaxGatewayPrices(
    itemPrices: OrderPriceWithQuantity[],
  ): TaxGatewayPrice[] {
    return itemPrices.map(({ orderPrice }) =>
      this.convertToTaxGatewayPrice(orderPrice),
    );
  }

  /**
   * Applies tax calculation results back to OrderPrice objects.
   * Stores tax arrays and recalculates both amounts.
   */
  applyTaxResultsToOrderPrices(
    itemPrices: OrderPriceWithQuantity[],
    taxResults: TaxGatewayResultPrice[],
  ): void {
    itemPrices.forEach(({ orderPrice }, index) => {
      const taxResult = taxResults[index];
      this.updateOrderPriceWithTaxResult(orderPrice, taxResult);
    });
  }

  /**
   * Converts an OrderPrice to TaxGatewayPrice format.
   */
  private convertToTaxGatewayPrice(orderPrice: OrderPrice): TaxGatewayPrice {
    const isInclusive = orderPrice.isInclusive ?? false;
    const price = orderPrice.price;

    // Select price value based on tax inclusivity
    const priceValue = this.selectPriceValue(price, isInclusive);

    // Extract taxCategory for tax engine (CereTax requires single tax item)
    const taxArray = price?.tax || [];
    const singleTaxItem =
      taxArray.length > 0 && taxArray[0]?.taxCategory
        ? [{ taxCategory: taxArray[0].taxCategory }]
        : [];

    return {
      id: orderPrice.productOfferingPrice?.id,
      href: orderPrice.productOfferingPrice?.href,
      name: orderPrice.name || orderPrice.productOfferingPrice?.name,
      description: orderPrice.description || orderPrice.name,
      priceType: orderPrice.priceType,
      recurringChargePeriodType: orderPrice.recurringChargePeriod,
      price: priceValue,
      tax: singleTaxItem,
      isInclusive,
    };
  }

  /**
   * Selects the appropriate price value based on tax inclusivity.
   * Tax-inclusive: requires taxIncludedAmount
   * Tax-exclusive: requires dutyFreeAmount
   * Throws error if required field is missing.
   */
  private selectPriceValue(
    orderPrice: ProductOrderPrice | undefined,
    isInclusive: boolean,
  ): Money | undefined {
    if (!orderPrice) {
      return;
    }

    const requiredAmount = isInclusive
      ? orderPrice.taxIncludedAmount
      : orderPrice.dutyFreeAmount;

    if (!requiredAmount) {
      const fieldName = isInclusive ? 'taxIncludedAmount' : 'dutyFreeAmount';
      throw new Error(
        `Tax-${isInclusive ? 'inclusive' : 'exclusive'} price missing required field: ${fieldName}`,
      );
    }

    return {
      unit: requiredAmount.unit,
      value: requiredAmount.value,
    };
  }

  /**
   * Updates OrderPrice with tax calculation results.
   * Stores tax array and recalculates both amounts.
   */
  private updateOrderPriceWithTaxResult(
    orderPrice: OrderPrice,
    taxResult: TaxGatewayResultPrice,
  ): void {
    if (!orderPrice.price) {
      return;
    }

    const isInclusive = orderPrice.isInclusive ?? false;

    orderPrice.price.tax = taxResult.tax;
    this.recalculateAmounts(orderPrice, isInclusive);
  }

  /**
   * Recalculates dutyFreeAmount and taxIncludedAmount based on tax arrays.
   * Tax-exclusive: taxIncludedAmount = dutyFreeAmount + sum(taxAmounts)
   * Tax-inclusive: dutyFreeAmount = taxIncludedAmount - sum(taxAmounts)
   */
  private recalculateAmounts(
    orderPrice: OrderPrice,
    isInclusive: boolean,
  ): void {
    const price = orderPrice.price;
    if (!price?.tax?.length) {
      return;
    }

    const totalTaxAmount = price.tax.reduce(
      (sum, tax) => sum + (tax.taxAmount?.value ?? 0),
      0,
    );

    if (isInclusive) {
      if (price.taxIncludedAmount?.value !== undefined) {
        price.dutyFreeAmount = {
          unit: price.taxIncludedAmount.unit,
          value: Number(
            (price.taxIncludedAmount.value - totalTaxAmount).toFixed(2),
          ),
        };
      }
    } else {
      if (price.dutyFreeAmount?.value !== undefined) {
        price.taxIncludedAmount = {
          unit: price.dutyFreeAmount.unit,
          value: Number(
            (price.dutyFreeAmount.value + totalTaxAmount).toFixed(2),
          ),
        };
      }
    }
  }
}
