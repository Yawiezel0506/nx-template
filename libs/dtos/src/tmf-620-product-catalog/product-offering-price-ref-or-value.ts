import { ApiProperty } from '@nestjs/swagger';

import { Money, Quantity, TimePeriod, PlaceRef } from '@commerce/dtos';

import { BundledProductOfferingPriceRelationship } from './bundled-product-offering-price-relationship';
import { ConstraintRef } from './constraint-ref';
import { POPAlteration } from './pop-alteration';
import { PricingLogicAlgorithm } from './pricing-logic-algorithm';
import { ProductOfferingPriceRelationship } from './product-offering-price-relationship';
import { ProductOfferingTerm } from './product-offering-term';
import { ProductSpecificationCharacteristicValueUse } from './product-specification-characteristic-value-use';
import { TaxItem } from './tax-item';

/**
 * A new product offering price being created by value or a reference to an existing product offering price that already created. The polymorphic attributes @type, @schemaLocation & @referredType are related to the product offering price and not to this ReforValue structure
 */
export class ProductOfferingPriceRefOrValue {
  /**
   * When sub-classing, this defines the super-class
   */
  @ApiProperty({
    description: `When sub-classing, this defines the super-class`,
    required: false,
  })
  '@baseType'?: string;
  /**
   * The actual type of the target instance when needed for disambiguation.
   */
  @ApiProperty({
    description: `The actual type of the target instance when needed for disambiguation.`,
    required: true,
  })
  '@referredType': string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  @ApiProperty({
    description: `A URI to a JSON-Schema file that defines additional attributes and relationships`,
    required: false,
  })
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class Extensible name
   */
  @ApiProperty({
    description: `When sub-classing, this defines the sub-class Extensible name`,
    required: false,
    default: 'ProductOfferingPriceRefOrValue',
  })
  '@type'?: string;
  /**
   * this object represents a bundle relationship from a bundle product offering price (parent) to a simple product offering price (child). A simple product offering price may participate in more than one bundle relationship.
   */
  @ApiProperty({
    description: `this object represents a bundle relationship from a bundle product offering price (parent) to a simple product offering price (child). A simple product offering price may participate in more than one bundle relationship.`,
    required: false,
    isArray: true,
    type: () => BundledProductOfferingPriceRelationship,
  })
  bundledPopRelationship?: BundledProductOfferingPriceRelationship[];
  /**
   * The Constraint resource represents a policy/rule applied to ProductOfferingPrice.
   */
  @ApiProperty({
    description: `The Constraint resource represents a policy/rule applied to ProductOfferingPrice.`,
    required: false,
    isArray: true,
    type: () => ConstraintRef,
  })
  constraint?: ConstraintRef[];
  /**
   * Description of the productOfferingPrice
   */
  @ApiProperty({
    description: `Description of the productOfferingPrice`,
    required: false,
  })
  description?: string;
  /**
   * an object that contains the localizable fields and their equivalents in each of the supported languages.
   */
  @ApiProperty({
    description: `an object that contains the localizable fields and their equivalents in each of the supported languages.`,
    required: false,
    example: {
      multilingualEntityField1: {
        language1: 'translation1',
        language2: 'translation2',
      },
      multilingualEntityField2: { language1: 'translation1' },
    },
  })
  dictionary?: object;
  /**
   * Hyperlink reference
   */
  @ApiProperty({ description: `Hyperlink reference`, required: true })
  href: string;
  /**
   * unique identifier
   */
  @ApiProperty({ description: `unique identifier`, required: true })
  id: string;
  /**
   * A flag indicating if this ProductOfferingPrice is composite (bundle) or not
   */
  @ApiProperty({
    description: `A flag indicating if this ProductOfferingPrice is composite (bundle) or not`,
    required: false,
  })
  isBundle?: boolean;
  /**
   * the last update time of this ProductOfferingPrice
   */
  @ApiProperty({
    description: `the last update time of this ProductOfferingPrice`,
    required: false,
  })
  lastUpdate?: Date;
  /**
   * the lifecycle status of this ProductOfferingPrice
   */
  @ApiProperty({
    description: `the lifecycle status of this ProductOfferingPrice`,
    required: false,
  })
  lifecycleStatus?: string;
  /**
   * Name of the productOfferingPrice
   */
  @ApiProperty({
    description: `Name of the productOfferingPrice`,
    required: true,
  })
  name: string;
  /**
   * Percentage to apply if this Product Offering Price is an Alteration (such as a Discount)
   */
  @ApiProperty({
    description: `Percentage to apply if this Product Offering Price is an Alteration (such as a Discount)`,
    required: false,
  })
  percentage?: number;
  /**
   * Place defines the places where the products are sold or delivered.
   */
  @ApiProperty({
    description: `Place defines the places where the products are sold or delivered.`,
    required: false,
    isArray: true,
    type: () => PlaceRef,
  })
  place?: PlaceRef[];
  /**
   * Product Offering Prices related to this Product Offering Price, for example a price alteration such as allowance or discount
   */
  @ApiProperty({
    description: `Product Offering Prices related to this Product Offering Price, for example a price alteration such as allowance or discount`,
    required: false,
    isArray: true,
    type: () => ProductOfferingPriceRelationship,
  })
  popRelationship?: ProductOfferingPriceRelationship[];
  /**
   * A base / value business entity used to represent money
   */
  @ApiProperty({
    description: `A base / value business entity used to represent money`,
    required: false,
    type: () => Money,
  })
  price?: Money;
  /**
   */
  @ApiProperty({
    description: ``,
    required: false,
    isArray: true,
    type: () => POPAlteration,
  })
  priceAlteration?: POPAlteration[];
  /**
   * A category that describes the price charge, such as recurring, penalty, One time fee and so forth.
   */
  @ApiProperty({
    description: `A category that describes the price charge, such as recurring, penalty, One time fee and so forth.`,
    required: false,
    example: 'recurring, one-time, upfront, subscription',
    default: 'recurring',
  })
  priceType?: string;
  /**
   * The PricingLogicAlgorithm entity represents an instantiation of an interface specification to external rating function (without a modeled behavior in SID). Some of the parameters of the interface definition may be already set (such as price per unit) and some may be gathered during the rating process from the event (such as call duration) or from ProductCharacteristicValues (such as assigned bandwidth).
   */
  @ApiProperty({
    description: `The PricingLogicAlgorithm entity represents an instantiation of an interface specification to external rating function (without a modeled behavior in SID). Some of the parameters of the interface definition may be already set (such as price per unit) and some may be gathered during the rating process from the event (such as call duration) or from ProductCharacteristicValues (such as assigned bandwidth).`,
    required: false,
    isArray: true,
    type: () => PricingLogicAlgorithm,
  })
  pricingLogicAlgorithm?: PricingLogicAlgorithm[];
  /**
   * A use of the ProductSpecificationCharacteristicValue by a ProductOfferingPrice to which additional properties (attributes) apply or override the properties of similar properties contained in ProductSpecificationCharacteristicValue. It should be noted that characteristics which their value(s) addressed by this object must exist in corresponding product specification. The available characteristic values for a ProductSpecificationCharacteristic in a Product specification can be modified at the ProductOffering and ProcuctOfferingPrice level. The list of values in ProductSpecificationCharacteristicValueUse is a strict subset of the list of values as defined in the corresponding product specification characteristics.
   */
  @ApiProperty({
    description: `A use of the ProductSpecificationCharacteristicValue by a ProductOfferingPrice to which additional properties (attributes) apply or override the properties of similar properties contained in ProductSpecificationCharacteristicValue. It should be noted that characteristics which their value(s) addressed by this object must exist in corresponding product specification. The available characteristic values for a ProductSpecificationCharacteristic in a Product specification can be modified at the ProductOffering and ProcuctOfferingPrice level. The list of values in ProductSpecificationCharacteristicValueUse is a strict subset of the list of values as defined in the corresponding product specification characteristics.`,
    required: false,
    isArray: true,
    type: () => ProductSpecificationCharacteristicValueUse,
  })
  prodSpecCharValueUse?: ProductSpecificationCharacteristicValueUse[];
  /**
   * A list of conditions under which a ProductOfferingPrice is made available to Customers. For instance, a Product Offering Price can be offered with multiple commitment periods.
   */
  @ApiProperty({
    description: `A list of conditions under which a ProductOfferingPrice is made available to Customers. For instance, a Product Offering Price can be offered with multiple commitment periods.`,
    required: false,
    isArray: true,
    type: () => ProductOfferingTerm,
  })
  productOfferingTerm?: ProductOfferingTerm[];
  /**
   * the period of the recurring charge:  1, 2, ... .It sets to zero if it is not applicable
   */
  @ApiProperty({
    description: `the period of the recurring charge:  1, 2, ... .It sets to zero if it is not applicable`,
    required: false,
  })
  recurringChargePeriodLength?: number;
  /**
* The period type to repeat the application of the price
Could be month, week...
*/
  @ApiProperty({
    description: `The period type to repeat the application of the price
Could be month, week...`,
    required: false,
    example: 'one-time, day, week, month, quarter, year',
  })
  recurringChargePeriodType?: string;
  /**
   * An amount of money levied on the price of a Product by a legislative body.
   */
  @ApiProperty({
    description: `An amount of money levied on the price of a Product by a legislative body.`,
    required: false,
    isArray: true,
    type: () => TaxItem,
  })
  tax?: TaxItem[];
  /**
   * The testing users that have access to the product offering price when its lifecycleStatus is In Test
   */
  @ApiProperty({
    description: `The testing users that have access to the product offering price when its lifecycleStatus is In Test`,
    required: false,
    isArray: true,
    type: () => String,
  })
  testUsers?: string[];
  /**
   * An amount in a given unit
   */
  @ApiProperty({
    description: `An amount in a given unit`,
    required: false,
    type: () => Quantity,
  })
  unitOfMeasure?: Quantity;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  @ApiProperty({
    description: `A period of time, either as a deadline (endDateTime only) a startDateTime only, or both`,
    required: false,
    type: () => TimePeriod,
  })
  validFor?: TimePeriod;
  /**
   * ProductOffering version
   */
  @ApiProperty({ description: `ProductOffering version`, required: false })
  version?: number;
}
