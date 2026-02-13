import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { Money, PriceAlteration } from '@commerce/entities';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { OrderPrice } from '../../../../db';

/**
 * Product-order specific alteration processor that respects tax inclusivity.
 * Works on catalog price only (dutyFreeAmount for tax-exclusive, taxIncludedAmount for tax-inclusive).
 */
@Injectable()
export class OrderAlterationProcessorService {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(OrderAlterationProcessorService.name);
  }

  /**
   * Converts price alterations to fixed discount amounts, respecting tax inclusivity.
   * Tax-exclusive: works on dutyFreeAmount (catalog price)
   * Tax-inclusive: works on taxIncludedAmount (catalog price)
   * Mutates the input OrderPrice in place (both price and priceAlteration).
   */
  applyAlterations(orderPrice: OrderPrice): void {
    if (!orderPrice.priceAlteration?.length) {
      return;
    }

    const isInclusive = orderPrice.isInclusive!;
    const { catalogPrice, currency } = this.getCatalogPriceAndCurrency(
      orderPrice,
      isInclusive,
    );

    const sortedAlterations = this.sortAlterationsByPriority(
      orderPrice.priceAlteration,
    );

    const discountAlterations: PriceAlteration[] = [];
    let currentPrice = catalogPrice;

    for (const alteration of sortedAlterations) {
      const result = this.processAlteration(
        alteration,
        currentPrice,
        currency,
        isInclusive,
      );

      discountAlterations.push(result.evaluatedAlteration);
      currentPrice = result.newPrice;
    }

    // Update orderPrice with converted discount alterations and adjusted price
    orderPrice.priceAlteration = discountAlterations;
    this.updateOrderPrice(orderPrice, currentPrice, currency, isInclusive);
  }

  /**
   * Aggregates discount alterations from multiple prices
   */
  aggregateDiscountAlterations(
    priceAlterations: PriceAlteration[],
  ): PriceAlteration[] {
    const alterationMap = new Map<string, PriceAlteration>();

    priceAlterations
      .filter((alteration) => alteration.priceType === 'discount')
      .forEach((alteration) => {
        const key = this.getAlterationKey(alteration);
        const { dutyFreeValue, taxIncludedValue, currency } =
          this.extractAlterationValues(alteration);

        if (alterationMap.has(key)) {
          this.aggregateWithExisting(
            alterationMap.get(key)!,
            dutyFreeValue,
            taxIncludedValue,
          );
        } else {
          alterationMap.set(
            key,
            this.createAggregatedAlteration(
              alteration,
              dutyFreeValue,
              taxIncludedValue,
              currency,
            ),
          );
        }
      });

    return Array.from(alterationMap.values());
  }

  /**
   * Calculates the discount amount for a percentage discount
   */
  private calculatePercentageDiscount(
    basePrice: number,
    percentage: number,
  ): number {
    if (!basePrice || !percentage) return 0;
    return (basePrice * percentage) / 100;
  }

  /**
   * Gets the catalog price and currency based on tax inclusivity
   */
  private getCatalogPriceAndCurrency(
    orderPrice: OrderPrice,
    isInclusive: boolean,
  ): { catalogPrice: number; currency?: string } {
    if (isInclusive) {
      return {
        catalogPrice: orderPrice.price?.taxIncludedAmount?.value || 0,
        currency: orderPrice.price?.taxIncludedAmount?.unit,
      };
    }
    return {
      catalogPrice: orderPrice.price?.dutyFreeAmount?.value || 0,
      currency: orderPrice.price?.dutyFreeAmount?.unit,
    };
  }

  /**
   * Sorts alterations by priority (lower priority number = higher priority)
   */
  private sortAlterationsByPriority(
    alterations: PriceAlteration[],
  ): PriceAlteration[] {
    return [...alterations].sort(
      (a, b) => (a.priority || Infinity) - (b.priority || Infinity),
    );
  }

  /**
   * Processes a single alteration and returns the evaluated alteration and updated price
   */
  private processAlteration(
    alteration: PriceAlteration,
    currentPrice: number,
    currency: string | undefined,
    isInclusive: boolean,
  ): {
    evaluatedAlteration: PriceAlteration;
    newPrice: number;
    discountAmount: number;
  } {
    if (alteration.priceType === 'discount') {
      return this.processDiscountAlteration(
        alteration,
        currentPrice,
        currency,
        isInclusive,
      );
    }

    if (alteration.priceType === 'override') {
      return this.processOverrideAlteration(
        alteration,
        currentPrice,
        currency,
        isInclusive,
      );
    }

    throw new InternalServerErrorException(
      `Unsupported price alteration type: ${alteration.priceType}`,
    );
  }

  /**
   * Processes a discount alteration (percentage or fixed amount)
   */
  private processDiscountAlteration(
    alteration: PriceAlteration,
    currentPrice: number,
    currency: string | undefined,
    isInclusive: boolean,
  ): {
    evaluatedAlteration: PriceAlteration;
    newPrice: number;
    discountAmount: number;
  } {
    const evaluatedAlteration = this.cloneAlteration(alteration);
    let discountAmount: number;

    if (alteration.price.percentage !== undefined) {
      // Percentage discount: calculate from current price
      discountAmount = this.calculatePercentageDiscount(
        currentPrice,
        alteration.price.percentage,
      );
      this.convertPercentageToFixedDiscount(
        evaluatedAlteration,
        discountAmount,
        currency,
        isInclusive,
      );
    } else {
      // Fixed discount: extract amount from catalog price field
      discountAmount = this.extractDiscountAmount(alteration, isInclusive);
      if (discountAmount === 0) {
        throw new InternalServerErrorException(
          'Price alteration of type discount is missing both amount and percentage',
        );
      }
    }

    const newPrice = Math.max(0, currentPrice - discountAmount);

    return {
      evaluatedAlteration,
      newPrice,
      discountAmount,
    };
  }

  /**
   * Processes an override alteration (converts to discount)
   */
  private processOverrideAlteration(
    alteration: PriceAlteration,
    currentPrice: number,
    currency: string | undefined,
    isInclusive: boolean,
  ): {
    evaluatedAlteration: PriceAlteration;
    newPrice: number;
    discountAmount: number;
  } {
    const overrideAmount = this.extractOverrideAmount(alteration, isInclusive);

    if (overrideAmount === undefined) {
      throw new InternalServerErrorException(
        'override price alteration is missing override amount',
      );
    }

    const discountAmount = Math.max(0, currentPrice - overrideAmount);
    const evaluatedAlteration = this.cloneAlteration(alteration);

    // Convert override to discount alteration
    evaluatedAlteration.priceType = 'discount';
    this.setDiscountAmounts(
      evaluatedAlteration,
      discountAmount,
      currency,
      isInclusive,
    );

    return {
      evaluatedAlteration,
      newPrice: overrideAmount,
      discountAmount,
    };
  }

  /**
   * Clones an alteration to avoid mutating the original
   */
  private cloneAlteration(alteration: PriceAlteration): PriceAlteration {
    return {
      ...alteration,
      price: { ...alteration.price },
    };
  }

  /**
   * Converts a percentage discount to a fixed discount amount
   */
  private convertPercentageToFixedDiscount(
    alteration: PriceAlteration,
    discountAmount: number,
    currency: string | undefined,
    isInclusive: boolean,
  ): void {
    this.setDiscountAmounts(alteration, discountAmount, currency, isInclusive);
    delete alteration.price.percentage;
  }

  /**
   * Sets discount amounts on an alteration based on tax inclusivity
   */
  private setDiscountAmounts(
    alteration: PriceAlteration,
    amount: number,
    currency: string | undefined,
    isInclusive: boolean,
  ): void {
    const money: Money = { unit: currency, value: amount };

    if (isInclusive) {
      alteration.price.taxIncludedAmount = money;
      alteration.price.dutyFreeAmount = money;
    } else {
      alteration.price.dutyFreeAmount = money;
      alteration.price.taxIncludedAmount = money;
    }
  }

  /**
   * Extracts discount amount from alteration based on tax inclusivity
   */
  private extractDiscountAmount(
    alteration: PriceAlteration,
    isInclusive: boolean,
  ): number {
    if (isInclusive) {
      return alteration.price.taxIncludedAmount?.value ?? 0;
    }
    return alteration.price.dutyFreeAmount?.value ?? 0;
  }

  /**
   * Extracts override amount from alteration based on tax inclusivity
   */
  private extractOverrideAmount(
    alteration: PriceAlteration,
    isInclusive: boolean,
  ): number | undefined {
    if (isInclusive) {
      return alteration.price.taxIncludedAmount?.value;
    }
    return alteration.price.dutyFreeAmount?.value;
  }

  /**
   * Updates the order price with the final adjusted price
   */
  private updateOrderPrice(
    orderPrice: OrderPrice,
    finalPrice: number,
    currency: string | undefined,
    isInclusive: boolean,
  ): void {
    if (!orderPrice.price) {
      return;
    }

    const money: Money = { unit: currency, value: finalPrice };

    if (isInclusive) {
      orderPrice.price.taxIncludedAmount = money;
    } else {
      orderPrice.price.dutyFreeAmount = money;
    }
  }

  /**
   * Extracts values from an alteration for aggregation
   */
  private extractAlterationValues(alteration: PriceAlteration): {
    dutyFreeValue: number;
    taxIncludedValue: number;
    currency: string | undefined;
  } {
    return {
      dutyFreeValue: alteration.price.dutyFreeAmount?.value || 0,
      taxIncludedValue: alteration.price.taxIncludedAmount?.value || 0,
      currency: alteration.price.dutyFreeAmount?.unit,
    };
  }

  /**
   * Aggregates values with an existing alteration
   */
  private aggregateWithExisting(
    existing: PriceAlteration,
    dutyFreeValue: number,
    taxIncludedValue: number,
  ): void {
    if (existing.price.dutyFreeAmount?.value !== undefined) {
      existing.price.dutyFreeAmount.value += dutyFreeValue;
    }
    if (existing.price.taxIncludedAmount?.value !== undefined) {
      existing.price.taxIncludedAmount.value += taxIncludedValue;
    }
  }

  /**
   * Creates a new aggregated alteration with only essential fields
   */
  private createAggregatedAlteration(
    alteration: PriceAlteration,
    dutyFreeValue: number,
    taxIncludedValue: number,
    currency: string | undefined,
  ): PriceAlteration {
    return {
      priceType: alteration.priceType,
      recurringChargePeriod: alteration.recurringChargePeriod,
      applicationDuration: alteration.applicationDuration,
      unitOfMeasure: alteration.unitOfMeasure,
      price: {
        dutyFreeAmount: {
          unit: currency,
          value: dutyFreeValue,
        },
        taxIncludedAmount: {
          unit: currency,
          value: taxIncludedValue,
        },
      },
    };
  }

  /**
   * Creates a key for grouping similar alterations
   */
  private getAlterationKey(alteration: PriceAlteration): string {
    return `${alteration.priceType || ''}#${
      alteration.recurringChargePeriod || ''
    }#${alteration.applicationDuration || Infinity}`;
  }
}
