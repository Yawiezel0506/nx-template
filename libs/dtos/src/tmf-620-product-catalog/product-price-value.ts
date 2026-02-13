import { Money } from '@commerce/dtos';

/**
 * Provides all amounts (tax included, duty free, tax rate), used currency and percentage to apply for Price Alteration.
 */
export class ProductPriceValue {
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
   * A base / value business entity used to represent money
   */
  dutyFreeAmount?: Money;
  /**
   * Percentage to apply for ProdOfferPriceAlteration
   */
  percentage?: number;
  /**
   * Tax category
   */
  taxCategory?: string;
  /**
   * A base / value business entity used to represent money
   */
  taxIncludedAmount?: Money;
  /**
   * Tax rate
   */
  taxRate?: number;
}
