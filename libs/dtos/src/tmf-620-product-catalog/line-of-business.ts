/**
 * A line of business represents the business segment to which the products belong
 */
export class LineOfBusiness {
  /**
   * The class type of the actual resource
   */
  '@type'?: string;
  /**
   * Reference of the related entity.
   */
  href: string;
  /**
   * The unique ID for this line of business
   */
  id: string;
  /**
   * The name for this line of business
   */
  name: string;
}
