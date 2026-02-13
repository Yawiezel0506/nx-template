/**
 * Account reference. A account may be a party account or a financial account.
 */
export class AccountRef {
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
   * When sub-classing, this defines the sub-class entity name
   */
  '@type'?: string;
  /**
   * Detailed description of the account
   */
  description?: string;
  /**
   * Reference of the account
   */
  href: string;
  /**
   * Unique identifier of the account
   */
  id: string;
  /**
   * Name of the account
   */
  name: string;
}
