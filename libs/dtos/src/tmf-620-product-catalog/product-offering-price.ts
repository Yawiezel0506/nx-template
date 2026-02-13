import { Money, PlaceRef, Quantity, TimePeriod } from '@commerce/dtos';

import { BundledProductOfferingPriceRelationship } from './bundled-product-offering-price-relationship';
import { ConstraintRef } from './constraint-ref';
import { POPAlteration } from './pop-alteration';
import { PricingLogicAlgorithm } from './pricing-logic-algorithm';
import { ProductOfferingPriceRelationship } from './product-offering-price-relationship';
import { ProductOfferingTerm } from './product-offering-term';
import { ProductSpecificationCharacteristicValueUse } from './product-specification-characteristic-value-use';
import { TaxItem } from './tax-item';

/**
 * Is based on both the basic cost to develop and produce products and the enterprises policy on revenue targets. This price may be further revised through discounting (a Product Offering Price that reflects an alteration). The price, applied for a productOffering may also be influenced by the productOfferingTerm, the customer selected, eg: a productOffering can be offered with multiple terms, like commitment periods for the contract. The price may be influenced by this productOfferingTerm. A productOffering may be cheaper with a 24 month commitment than with a 12 month commitment.
 */
export class ProductOfferingPrice {
  /**
   * the immediate base class type of this product offering price
   */
  '@baseType'?: string;
  /**
   * The actual type of the target instance when needed for disambiguation.
   */
  '@referredType': string;
  /**
   * hyperlink reference to the schema describing this resource
   */
  '@schemaLocation'?: string;
  /**
   * The class type of this Product offering price
   */
  '@type'?: string;
  /**
   * this object represents a bundle relationship from a bundle product offering price (parent) to a simple product offering price (child). A simple product offering price may participate in more than one bundle relationship.
   */
  bundledPopRelationship?: BundledProductOfferingPriceRelationship[];
  /**
   * The Constraint resource represents a policy/rule applied to ProductOfferingPrice.
   */
  constraint?: ConstraintRef[];
  /**
   * Description of the productOfferingPrice
   */
  description?: string;
  /**
   * an object that contains the localizable fields and their equivalents in each of the supported languages.
   */
  dictionary?: object;
  /**
   * Reference of the ProductOfferingPrice
   */
  href: string;
  /**
   * unique id of this resource
   */
  id: string;
  /**
   * A flag indicating if this ProductOfferingPrice is composite (bundle) or not
   */
  isBundle?: boolean;
  /**
   * the last update time of this ProductOfferingPrice
   */

  lastUpdate?: Date;
  /**
   * the lifecycle status of this ProductOfferingPrice
   */
  lifecycleStatus?: string;
  /**
   * Name of the productOfferingPrice
   */
  name: string;
  /**
   * Percentage to apply if this Product Offering Price is an Alteration (such as a Discount)
   */
  percentage?: number;
  /**
   * Place defines the places where the products are sold or delivered.
   */
  place?: PlaceRef[];
  /**
   * Product Offering Prices related to this Product Offering Price, for example a price alteration such as allowance or discount
   */
  popRelationship?: ProductOfferingPriceRelationship[];
  /**
   * A base / value business entity used to represent money
   */
  price?: Money;
  /**
   */
  priceAlteration?: POPAlteration[];
  /**
   * A category that describes the price, such as recurring, discount, allowance, penalty, and so forth.
   */

  priceType?: string;
  /**
   * The PricingLogicAlgorithm entity represents an instantiation of an interface specification to external rating function (without a modeled behavior in SID). Some of the parameters of the interface definition may be already set (such as price per unit) and some may be gathered during the rating process from the event (such as call duration) or from ProductCharacteristicValues (such as assigned bandwidth).
   */

  pricingLogicAlgorithm?: PricingLogicAlgorithm[];
  /**
   * A use of the ProductSpecificationCharacteristicValue by a ProductOfferingPrice to which additional properties (attributes) apply or override the properties of similar properties contained in ProductSpecificationCharacteristicValue. It should be noted that characteristics which their value(s) addressed by this object must exist in corresponding product specification. The available characteristic values for a ProductSpecificationCharacteristic in a Product specification can be modified at the ProductOffering and ProcuctOfferingPrice level. The list of values in ProductSpecificationCharacteristicValueUse is a strict subset of the list of values as defined in the corresponding product specification characteristics.
   */

  prodSpecCharValueUse?: ProductSpecificationCharacteristicValueUse[];
  /**
   * A list of conditions under which a ProductOfferingPrice is made available to Customers. For instance, a Product Offering Price can be offered with multiple commitment periods.
   */

  productOfferingTerm?: ProductOfferingTerm[];
  /**
   * the period of the recurring charge:  1, 2, ... .It sets to zero if it is not applicable
   */
  recurringChargePeriodLength?: number;
  /**
* The period to repeat the application of the price
Could be month, week...
*/
  recurringChargePeriodType?: string;
  /**
   * An amount of money levied on the price of a Product by a legislative body.
   */
  tax?: TaxItem[];
  /**
   * The testing users that have access to the product offering price when its lifecycleStatus is In Test
   */
  testUsers?: string[];
  /**
   * An amount in a given unit
   */
  unitOfMeasure?: Quantity;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
  /**
   * ProductOfferingPrice version
   */
  version?: number;
}
