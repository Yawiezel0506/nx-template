import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { ITotalizer } from '@commerce/pricing-engine';

import { OrderPrice, TaxItem } from '../../../../db';

// CommercePrice is a type alias for OrderPrice in this context
type CommercePrice = OrderPrice;

/**
 * Product-order specific upfront totalizer.
 * Aggregates upfront and subscription prices, including amounts, tax arrays, and alterations.
 */
@Injectable()
export class OrderUpfrontTotalizer implements ITotalizer {
  readonly name = 'orderUpfrontTotalizer';
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(OrderUpfrontTotalizer.name);
  }

  totalize(prices: CommercePrice[]): CommercePrice[] {
    // Filter prices with priceType "upfront" or "subscription"
    const upfrontAndSubscriptionPrices = prices.filter(
      (price) =>
        price &&
        (price.priceType === 'upfront' || price.priceType === 'subscription'),
    ) as OrderPrice[];

    // Return empty array if no matching prices
    if (upfrontAndSubscriptionPrices.length === 0) {
      return [];
    }

    // Aggregate all upfront and subscription prices
    let totalPrice: OrderPrice | null = null;
    const allTaxArrays: TaxItem[][] = [];

    for (const price of upfrontAndSubscriptionPrices) {
      const orderPrice = price as OrderPrice;

      // Collect tax arrays for aggregation
      if (orderPrice.price?.tax) {
        allTaxArrays.push(orderPrice.price.tax);
      }

      // Aggregate prices by summing amounts
      if (!totalPrice) {
        totalPrice = this.createInitialPrice(orderPrice);
      } else {
        totalPrice = this.aggregatePrices(totalPrice, orderPrice);
      }
    }

    if (!totalPrice) {
      return [];
    }

    // Aggregate tax arrays by tax name/category
    const aggregatedTaxArray = this.aggregateTaxArrays(allTaxArrays);
    if (aggregatedTaxArray.length > 0) {
      if (!totalPrice.price) {
        totalPrice.price = {
          dutyFreeAmount: {
            unit: 'USD',
            value: 0,
          },
          taxIncludedAmount: {
            unit: 'USD',
            value: 0,
          },
        };
      }
      totalPrice.price.tax = aggregatedTaxArray;
    }

    return [totalPrice];
  }

  /**
   * Aggregates tax arrays by tax name + tax category (when both exist) or tax category only.
   * Sums taxAmount for same taxName + taxCategory combination or same taxCategory.
   */
  private aggregateTaxArrays(taxArrays: TaxItem[][]): TaxItem[] {
    const taxMap = new Map<string, TaxItem>();

    taxArrays.forEach((taxArray) => {
      taxArray.forEach((taxItem) => {
        // Use taxName + taxCategory combination (empty strings if not present)
        const taxName = taxItem.taxName ?? '';
        const taxCategory = taxItem.taxCategory ?? '';
        const key = `${taxName}|${taxCategory}`;

        if (taxMap.has(key)) {
          // Aggregate with existing tax item - sum taxAmount
          const existing = taxMap.get(key)!;
          if (existing.taxAmount && taxItem.taxAmount) {
            existing.taxAmount.value =
              (existing.taxAmount.value || 0) + (taxItem.taxAmount.value || 0);
          } else if (taxItem.taxAmount) {
            existing.taxAmount = cloneDeep(taxItem.taxAmount);
          }
        } else {
          // Create new tax item entry
          taxMap.set(key, cloneDeep(taxItem));
        }
      });
    });

    return Array.from(taxMap.values());
  }

  private createInitialPrice(price: OrderPrice): OrderPrice {
    const priceCopy = cloneDeep(price);
    return {
      '@type': 'UpfrontTotalPrice',
      priceType: 'upfront',
      isInclusive: priceCopy.isInclusive,
      price: {
        dutyFreeAmount: {
          unit: priceCopy.price?.dutyFreeAmount?.unit,
          value: priceCopy.price?.dutyFreeAmount?.value || 0,
        },
        taxIncludedAmount: {
          unit: priceCopy.price?.taxIncludedAmount?.unit,
          value: priceCopy.price?.taxIncludedAmount?.value || 0,
        },
      },
    };
  }

  /**
   * Aggregates two prices by summing both dutyFreeAmount and taxIncludedAmount.
   */
  private aggregatePrices(
    existing: OrderPrice,
    incoming: OrderPrice,
  ): OrderPrice {
    const aggregated = cloneDeep(existing);

    if (aggregated.price && incoming.price) {
      // Aggregate both amounts
      aggregated.price.dutyFreeAmount = {
        value:
          (existing.price?.dutyFreeAmount?.value || 0) +
          (incoming.price.dutyFreeAmount?.value || 0),
        unit:
          incoming.price.dutyFreeAmount?.unit ||
          existing.price?.dutyFreeAmount?.unit,
      };

      aggregated.price.taxIncludedAmount = {
        value:
          (existing.price?.taxIncludedAmount?.value || 0) +
          (incoming.price.taxIncludedAmount?.value || 0),
        unit:
          incoming.price.taxIncludedAmount?.unit ||
          existing.price?.taxIncludedAmount?.unit,
      };
    }

    return aggregated;
  }
}
