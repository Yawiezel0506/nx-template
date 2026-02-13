import { TimePeriod } from '@commerce/dtos';

/**
 * specification of a value (number or text or an object) that can be assigned to a Characteristic.
 */
export class CharacteristicValueSpecification {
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
   * If true, the Boolean Indicates if the value is the default value for a characteristic
   */
  isDefault?: boolean;
  /**
   * An indicator that specifies the inclusion or exclusion of the valueFrom and valueTo attributes. If applicable, possible values are "open", "closed", "closedBottom" and "closedTop".
   */
  rangeInterval?: string;
  /**
   * A regular expression constraint for given value
   */
  regex?: string;
  /**
   * A length, surface, volume, dry measure, liquid measure, money, weight, time, and the like. In general, a determinate quantity or magnitude of the kind designated, taken as a standard of comparison for others of the same kind, in assigning to them numerical values, as 1 foot, 1 yard, 1 mile, 1 square foot.
   */
  unitOfMeasure?: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
  /**
   */
  valueFrom?: number;
  /**
   * The upper range value that a characteristic can take on
   */
  valueTo?: number;
  /**
   * A kind of value that the characteristic value can take on, such as numeric, text and so forth
   */
  valueType?: string;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value?: any;
}
