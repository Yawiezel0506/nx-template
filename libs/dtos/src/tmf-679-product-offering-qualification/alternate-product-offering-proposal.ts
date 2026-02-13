import { ProductOfferingRef, ProductRefOrValue } from '@commerce/dtos';

/**
 * Alternate product Offering proposal is used when the requested product offering is not available with characteristic and date asked for. An alternate proposal could be a distinct product offering or product Spec close to requested one or same as requested but with a different activation date.
 */
export class AlternateProductOfferingProposal {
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
   * Alternate activation date in case seller is not able to meet requested expected activation date.
   */

  alternateActivationDate?: Date;
  /**
   * A product to be created defined by value or existing defined by reference. The polymorphic attributes @type, @schemaLocation & @referredType are related to the product entity and not the RelatedProductRefOrValue class itself
   */

  alternateProduct?: ProductRefOrValue;
  /**
   * ProductOffering reference. A product offering represents entities that are orderable from the provider of the catalog, this resource includes pricing information.
   */

  alternateProductOffering?: ProductOfferingRef;
  /**
   * Identifier of a alternate product offering proposal
   */

  id: string;
}
