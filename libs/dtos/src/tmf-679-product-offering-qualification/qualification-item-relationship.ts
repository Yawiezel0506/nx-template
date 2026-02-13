/**
 * Structure used to describe relationship between productOfferingQualification item from the same ProductOfferingQualification.
 */
export class QualificationItemRelationship {
  /**
   * When sub-classing, this defines the super-class
   */
  '@baseType'?: string;
  /**
   * A URI to a JSON-Schema file that defines additional attributes and relationships
   */
  '@schemaLocation'?: string;
  /**
   * When sub-classing, this defines the sub-class entity name
   */
  '@type'?: string;
  /**
   * Id of the ProductOfferingQualificationItem (from the same ProductOfferingQualificationItem).
   */
  id: string;
  /**
   * Type of relationship (ex: reliesOn, connectedTo, etc...)
   */
  relationshipType?: string;
}
