import { TimePeriod } from '@commerce/dtos';

/**
 * The PricingLogicAlgorithm entity represents an instantiation of an interface specification to external rating function (without a modeled bahavior in SID). Some of the parameters of the interface definiition may be already set (such as price per unit) and some may be gathered during the rating process from the event (such as call duration) or from ProductCharacteristicValues (such as assigned bandwidth)
 */
export class PricingLogicAlgorithm {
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
   * Description of the PricingLogicAlgorithm
   */
  description?: string;
  /**
   * Hyperlink reference
   */
  href: string;
  /**
   * unique identifier
   */
  id: string;
  /**
   * Name given to the PricingLogicAlgorithm
   */
  name: string;
  /**
   * id of corresponding PricingLogicAlgorithm specification
   */
  plaSpecId?: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
}
