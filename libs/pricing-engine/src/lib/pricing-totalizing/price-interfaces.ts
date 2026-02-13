/**
 * Minimal interface for price alterations.
 * Defines only the fields needed for quantity multiplication.
 */
export interface IPriceAlteration {
  price?: {
    dutyFreeAmount?: { unit?: string; value?: number };
    taxIncludedAmount?: { unit?: string; value?: number };
  };
}

/**
 * Minimal interface for prices that can be processed by totalizers.
 * This interface defines only the fields needed for generic totalization operations.
 */
export interface IPriceWithAmounts {
  priceType: string;
  recurringChargePeriod?: string;
  recurringChargePeriodLength?: number;
  price?: {
    dutyFreeAmount?: { unit?: string; value?: number };
    taxIncludedAmount?: { unit?: string; value?: number };
  };
  priceAlteration?: IPriceAlteration[];
}
