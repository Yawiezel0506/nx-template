/**
 * Constraint reference. The Constraint resource represents a policy/rule applied to an entity or entity spec.
 */
export class ConstraintRef {
  /**
   * When sub-classing, this defines the super-class
   */
  '@baseType'?: string;
  /**
   * The actual type of the target instance when needed for disambiguation.
   */
  '@referredType': string;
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
  id: string;
  /**
   * Name of the related entity.
   */
  version?: number;
}
