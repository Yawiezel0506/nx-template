import { IPriceWithAmounts } from './price-interfaces';

/**
 * Generic interface for price totalizers.
 * Each app should implement this interface with its own domain-specific price type.
 */
export interface ITotalizer<
  TPrice extends IPriceWithAmounts = IPriceWithAmounts,
> {
  readonly name: string;
  totalize(prices: TPrice[]): TPrice[];
}
