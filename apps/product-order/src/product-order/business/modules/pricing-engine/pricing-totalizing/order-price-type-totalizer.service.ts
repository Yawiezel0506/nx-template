import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';

import { PriceAlteration } from '@commerce/entities';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { ITotalizer } from '@commerce/pricing-engine';

import { OrderAlterationProcessorService } from './order-alteration-processor.service';
import { OrderPrice, TaxItem } from '../../../../db';

type CommercePrice = OrderPrice;

/**
 * Product-order specific price type totalizer.
 * Groups prices by type and aggregates amounts, tax arrays, and price alterations.
 */
@Injectable()
export class OrderPriceTypeTotalizer implements ITotalizer {
  readonly name = 'orderPriceTypeTotalizer';
  private readonly logger: CommerceLogger;

  constructor(
    private readonly orderAlterationProcessor: OrderAlterationProcessorService,
  ) {
    this.logger = createLogger(OrderPriceTypeTotalizer.name);
  }

  totalize(prices: CommercePrice[]): CommercePrice[] {
    const priceTypeMap = new Map<string, CommercePrice[]>();

    // Group prices by type
    prices.forEach((price) => {
      if (!price) return;

      const orderPrice = price as OrderPrice;
      const key = this.buildKey(
        orderPrice.priceType,
        orderPrice.recurringChargePeriod,
        orderPrice.recurringChargePeriodLength,
      );

      if (!priceTypeMap.has(key)) {
        priceTypeMap.set(key, []);
      }
      priceTypeMap.get(key)!.push(orderPrice);
    });

    // For each price type, aggregate prices
    const results: CommercePrice[] = [];
    for (const [, pricesForType] of priceTypeMap.entries()) {
      let totalPrice: OrderPrice | null = null;
      const processedAlterations: PriceAlteration[] = [];
      const allTaxArrays: TaxItem[][] = [];

      for (const price of pricesForType) {
        const orderPrice = price as OrderPrice;

        // Collect price alterations for aggregation
        if (orderPrice.priceAlteration) {
          processedAlterations.push(...orderPrice.priceAlteration);
        }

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

      if (!totalPrice) continue;

      // Aggregate discount alterations by key and sum them
      const aggregatedDiscounts =
        this.orderAlterationProcessor.aggregateDiscountAlterations(
          processedAlterations,
        );
      if (aggregatedDiscounts.length > 0) {
        totalPrice.priceAlteration = aggregatedDiscounts;
      }

      // Aggregate tax arrays by tax name/category
      const aggregatedTaxArray = this.aggregateTaxArrays(allTaxArrays);
      if (aggregatedTaxArray.length > 0 && totalPrice.price) {
        totalPrice.price.tax = aggregatedTaxArray;
      }

      results.push(totalPrice);
    }

    return results;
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
              (existing.taxAmount.value ?? 0) + (taxItem.taxAmount.value ?? 0);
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

  private buildKey(
    priceType?: string,
    recurringPeriod?: string,
    periodLength?: number,
  ): string {
    return `${priceType || ''}#${recurringPeriod || ''}#${periodLength || ''}`;
  }

  private createInitialPrice(price: OrderPrice): OrderPrice {
    const priceCopy = cloneDeep(price);
    return {
      priceType: priceCopy.priceType,
      recurringChargePeriod: priceCopy.recurringChargePeriod,
      recurringChargePeriodLength: priceCopy.recurringChargePeriodLength,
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
      priceAlteration: [...(priceCopy.priceAlteration || [])],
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
