import {
  AgreementRef,
  CategoryRef,
  ChannelRef,
  PlaceRef,
  ProductSpecificationRef,
  TimePeriod,
} from '@commerce/dtos';

import { AttachmentRefOrValue } from './attachment-ref-or-value';
import { BundledProductOffering } from './bundled-product-offering';
import { EnrichedProductOfferingPrice } from './enriched-product-offering-price';
import { LineOfBusiness } from './line-of-business';
import { MarketSegmentRef } from './market-segment-ref';
import { ProductOfferingCharacteristic } from './product-offering-characteristic';
import { ProductOfferingRelationship } from './product-offering-relationship';
import { ProductOfferingTerm } from './product-offering-term';
import { ProductSpecificationCharacteristicValueUse } from './product-specification-characteristic-value-use';
import { ResourceCandidateRef } from './resource-candidate-ref';
import { Selectiveness } from './selectiveness';
import { ServiceCandidateRef } from './service-candidate-ref';
import { SLARef } from './sla-ref';

/**
 * Represents entities that are orderable from the provider of the catalog, this resource includes pricing information.
 */
export class EnrichedProductOfferingWithPrices {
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
   * An agreement represents a contract or arrangement, either written or verbal and sometimes enforceable by law, such as a service level agreement or a customer price agreement. An agreement involves a number of other business entities, such as products, services, and resources and/or their specifications.
   */
  agreement?: AgreementRef[];
  /**
   * Complements the description of an element (for instance a product) through video, pictures...
   */
  attachment?: AttachmentRefOrValue[];
  /**
   * Sub-brand IDs that the resource belongs to
   */
  brandId?: string[];
  /**
   * A type of ProductOffering that belongs to a grouping of ProductOfferings made available to the market. It inherits of all attributes of ProductOffering.
   */
  bundledProductOffering?: BundledProductOffering[];
  /**
   * The category resource is used to group product offerings, service and resource candidates in logical containers. Categories can contain other categories and/or product offerings, resource or service candidates.
   */
  category?: CategoryRef[];
  /**
   * The channel defines the channel for selling product offerings.
   */
  channel?: ChannelRef[];
  /**
   * Description of the productOffering
   */
  description?: string;
  /**
   * an object that contains the localizable fields and their equivalents in each of the supported languages.
   */
  dictionary?: object;
  /**
   * Reference of the ProductOffering
   */
  href: string;
  /**
   * Unique identifier of the productOffering
   */
  id: string;
  /**
   * isBundle determines whether a productOffering represents a single productOffering (false), or a bundle of productOfferings (true).
   */
  isBundle?: boolean;
  /**
   * isSelective determines whether a productOffering can have a set of ProductOfferings that serve as choices that can be selected in the context of it.
   */
  isSelective?: boolean;
  /**
   * A flag indicating if this product offer can be sold stand-alone for sale or not. If this flag is false it indicates that the offer can only be sold within a bundle.
   */
  isSellable?: boolean;
  /**
   * Date and time of the last update
   */
  lastUpdate?: Date;
  /**
   * Used to indicate the current lifecycle status
   */
  lifecycleStatus?: string;
  /**
   * A line of business represents the business segment to which the products belong
   */
  lineOfBusiness?: LineOfBusiness;
  /**
   * provides references to the corresponding market segment as target of product offerings. A market segment is grouping of Parties, GeographicAreas, SalesChannels, and so forth.
   */
  marketSegment?: MarketSegmentRef[];
  /**
   * Name of the productOffering
   */
  name: string;
  /**
   * ProductOffering type: Plan, Add-on, Good or Action
   */
  offerType?: string;
  /**
   * Place defines the places where the products are sold or delivered.
   */
  place?: PlaceRef[];
  /**
   * A use of the ProductSpecificationCharacteristicValue by a ProductOffering to which additional properties (attributes) apply or override the properties of similar properties contained in ProductSpecificationCharacteristicValue. It should be noted that characteristics which their value(s) addressed by this object must exist in corresponding product specification. The available characteristic values for a ProductSpecificationCharacteristic in a Product specification can be modified at the ProductOffering level. For example, a characteristic 'Color' might have values White, Blue, Green, and Red. But, the list of values can be restricted to e.g. White and Blue in an associated product offering. It should be noted that the list of values in 'ProductSpecificationCharacteristicValueUse' is a strict subset of the list of values as defined in the corresponding product specification characteristics.
   */
  prodSpecCharValueUse?: ProductSpecificationCharacteristicValueUse[];
  /**
   * A use of the ProductOfferingCharacteristicValue by a ProductOffering to which additional properties (attributes) apply or override the properties of similar properties contained in ProductSpecificationCharacteristicValue. It should be noted that characteristics which their value(s) addressed by this object must exist in corresponding product specification. The available characteristic values for a ProductSpecificationCharacteristic in a Product specification can be modified at the ProductOffering level. For example, a characteristic 'Color' might have values White, Blue, Green, and Red. But, the list of values can be restricted to e.g. White and Blue in an associated product offering. It should be noted that the list of values in 'ProductSpecificationCharacteristicValueUse' is a strict subset of the list of values as defined in the corresponding product specification characteristics.
   */
  productOfferingCharacteristic?: ProductOfferingCharacteristic[];
  /**
   * An amount, usually of money, that is asked for or allowed when a ProductOffering is bought, rented, or leased. The price is valid for a defined period of time and may not represent the actual price paid by a customer.
   */
  productOfferingPrice?: EnrichedProductOfferingPrice[];
  /**
   * A relationship between this product offering and other product offerings.
   */
  productOfferingRelationship?: ProductOfferingRelationship[];
  /**
   * A condition under which a ProductOffering is made available to Customers. For instance, a productOffering can be offered with multiple commitment periods.
   */
  productOfferingTerm?: ProductOfferingTerm[];
  /**
   * Product specification reference: A ProductSpecification is a detailed description of a tangible or intangible object made available externally in the form of a ProductOffering to customers or other parties playing a party role.
   */
  productSpecification?: ProductSpecificationRef;
  /**
   * ResourceCandidate is an entity that makes a resource specification available to a catalog. A ResourceCandidate and its associated resource specification may be published - made visible - in any number of resource catalogs, or in none.
   */
  resourceCandidate?: ResourceCandidateRef;
  /**
   * Represents the acceptable range for the total number of choice selections that must be made when the ProductOffering is ordered
   */
  selectiveness?: Selectiveness;
  /**
   * ServiceCandidate reference. ServiceCandidate is an entity that makes a ServiceSpecification available to a catalog.
   */
  serviceCandidate?: ServiceCandidateRef;
  /**
   * ServiceLevelAgreement reference: A service level agreement (SLA) is a type of agreement that represents a formal negotiated agreement between two parties designed to create a common understanding about products, services, priorities, responsibilities, and so forth. The SLA is a set of appropriate procedures and targets formally or informally agreed between parties in order to achieve and maintain specified Quality of Service.
   */
  serviceLevelAgreement?: SLARef;
  /**
   * A string providing a complementary information on the value of the lifecycle status attribute.
   */
  statusReason?: string;
  /**
   * The testing users that have access to the product offering when its lifecycleStatus is In Test
   */
  testUsers?: string[];
  /**
   * A period of time, either as a deadline (endDateTime only) a startDateTime only, or both
   */
  validFor?: TimePeriod;
  /**
   * ProductOffering version
   */
  version?: number;
}
