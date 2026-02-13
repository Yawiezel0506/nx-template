/**
 * ServiceCandidate reference. ServiceCandidate is an entity that makes a ServiceSpecification available to a catalog.
 */
export class ServiceCandidateRef {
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
