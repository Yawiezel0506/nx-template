import { TimePeriod } from '@commerce/dtos';
/**
 */
export class Constraint {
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
   * URI for this Constraint
   */
  href: string;
  /**
   * Unique identifier for this particular Constraint
   */
  id: string;
  /**
   * Latest update date of constraint.
   */
  lastUpdate?: Date;
  /**
   * Used to indicate the current lifecycle status
   */
  lifecycleStatus?: string;
  /**
   * string containing the constraint name
   */
  name: string;
  /**
   * string containing the constraint expression
   */
  payload?: string;
  /**
   * The testing users that have access to the constraint when its lifecycleStatus is In Test
   */
  testUsers?: string[];
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
  /**
   * Constraint version
   */
  version?: number;
}
