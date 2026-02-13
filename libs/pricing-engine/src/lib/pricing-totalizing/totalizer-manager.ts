import { IPriceWithAmounts } from './price-interfaces';
import { ITotalizer } from './totalizer.interface';

/**
 * Generic manager for registering and executing totalizers.
 * Works with any price type that extends IPriceWithAmounts.
 */
export class TotalizersManager<
  TPrice extends IPriceWithAmounts = IPriceWithAmounts,
> {
  private readonly totalizers: Map<string, ITotalizer<TPrice>> = new Map();

  register(totalizer: ITotalizer<TPrice>): void {
    this.totalizers.set(totalizer.name, totalizer);
  }

  totalize(prices: TPrice[]): TPrice[] {
    prices = prices || [];

    const allTotals: TPrice[] = [];

    this.totalizers.forEach((totalizer) => {
      const totals = totalizer.totalize(prices);
      allTotals.push(...totals);
    });

    return allTotals;
  }
}
