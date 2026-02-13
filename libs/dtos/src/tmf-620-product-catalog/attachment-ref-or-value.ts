import { Quantity, TimePeriod } from '@commerce/dtos';

/**
 * An attachment by value or by reference. An attachment complements the description of an element, for example through a document, a video, a picture.
 */
export class AttachmentRefOrValue {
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
   * Attachment type such as video, picture
   */
  attachmentType?: string;
  /**
   * The actual contents of the attachment object, if embedded, encoded as base64
   */
  content?: string;
  /**
   * A narrative text describing the content of the attachment
   */
  description?: string;
  /**
   * URI for this Attachment
   */
  href: string;
  /**
   * Unique identifier for this particular attachment
   */
  id: string;
  /**
   * Used to indicate the current lifecycle status
   */
  lifecycleStatus?: string;
  /**
   * Attachment mime type such as extension file for video, picture and document
   */
  mimeType?: string;
  /**
   * The name of the attachment
   */
  name: string;
  /**
   * An amount in a given unit
   */
  size?: Quantity;
  /**
   * The testing users that have access to the attachment when its lifecycleStatus is In Test
   */
  testUsers?: string[];
  /**
   * Uniform Resource Locator, is a web page address (a subset of URI)
   */
  url?: string;
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
  /**
   * Attachment version
   */
  version?: number;
}
