import { TimePeriod, Duration } from '@commerce/dtos';

/**
 * A condition under which a ProductOffering is made available to Customers. For instance, a productOffering can be offered with multiple commitment periods.
 */
export class ProductOfferingTerm {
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
   * Description of the productOfferingTerm
   */
  description?: string;
  /**
   * an object that contains the localizable fields and their equivalents in each of the supported languages.
   */
  dictionary?: object;
  /**
   * A time interval in a given unit of time
   */
  duration?: Duration;
  /**
   * Name of the productOfferingTerm
   */
  name: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
}
