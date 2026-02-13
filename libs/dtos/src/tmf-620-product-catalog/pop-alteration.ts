import { Quantity, TimePeriod, Duration } from '@commerce/dtos';

import { ProductPriceValue } from './product-price-value';

/**
 * Is an amount, usually of money, that modifies the price charged for an order item.
 */
export class POPAlteration {
  /**
   * When sub-classing, this defines the super-class
   */
  '@baseType'?: string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class Extensible name
   */
  '@type'?: string;
  /**
   * A time interval in a given unit of time
   */
  applicationDuration?: Duration;
  /**
   * A narrative that explains in detail the semantics of this order item price alteration
   */
  description?: string;
  /**
   * an object that contains the localizable fields and their equivalents in each of the supported languages.
   */
  dictionary?: object;
  /**
   * Hyperlink reference
   */
  id: string;
  /**
   * Name given to this price alteration
   */
  name: string;
  /**
   * Provides all amounts (tax included, duty free, tax rate), used currency and percentage to apply for Price Alteration.
   */
  price: ProductPriceValue;
  /**
   * A category that describes the price such as recurring, one time and usage.
   */
  priceType: string;
  /**
   * Priority level for applying this alteration among all the defined alterations on the order item price
   */
  priority?: number;
  /**
   * Could be month, week...
   */
  recurringChargePeriod?: string;
  /**
   * An amount in a given unit
   */
  unitOfMeasure?: Quantity;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
}
