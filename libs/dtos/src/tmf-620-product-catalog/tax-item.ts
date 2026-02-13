import { Money } from '@commerce/dtos';
/**
 * A tax item is created for each tax rate and tax type used in the bill.
 */
export class TaxItem {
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
   * Hyperlink reference
   */
  href: string;
  /**
   * unique identifier
   */
  id: string;
  /**
   * A base / value business entity used to represent money
   */
  taxAmount?: Money;
  /**
   * Tax category. To explicitly define a non-taxable POP, 'Non-taxable' taxCategory is used.
   */
  taxCategory?: string;
  /**
   * Applied rate of the tax
   */
  taxRate?: number;
}
