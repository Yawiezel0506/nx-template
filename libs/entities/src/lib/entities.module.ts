import { Module } from '@nestjs/common';

import { AgreementItemRefMapper } from './agreement-item-ref';
import { BillingAccountRefMapper } from './billing-account-ref';
import { CharacteristicMapper } from './characteristic';
import { GeographicLocationRefOrValueMapper } from './geographic-location-ref-or-value';
import { GeographicSubAddressMapper } from './geographic-sub-address';
import { MoneyMapper } from './money';
import { NoteMapper } from './note';
import { PriceMapper } from './price';
import { PriceAlterationMapper } from './price-alteration';
import { ProductOfferingPriceRefMapper } from './product-offering-price-ref';
import { ProductOfferingRefMapper } from './product-offering-ref';
import { ProductPriceMapper } from './product-price';
import { ProductRefOrValueMapper } from './product-ref-or-value';
import { ProductRelationshipMapper } from './product-relationship';
import { ProductSpecificationRefMapper } from './product-specification-ref';
import { ProductTermMapper } from './product-term';
import { QuantityMapper } from './quantity';
import { RelatedPartyMapper } from './related-party';
import { RelatedPlaceRefOrValueMapper } from './related-place-ref-or-value';
import { RelatedProductOrderItemMapper } from './related-product-order-item';
import { ResourceRefMapper } from './resource-ref';
import { ServiceRefMapper } from './service-ref';
import { TargetProductSchemaMapper } from './target-product-schema';
import { TimePeriodMapper } from './time-period';

const MAPPERS = [
  // Base mappers (no dependencies)
  MoneyMapper,
  QuantityMapper,
  TimePeriodMapper,
  NoteMapper,
  CharacteristicMapper,
  RelatedPartyMapper,
  ProductOfferingRefMapper,
  ProductOfferingPriceRefMapper,
  BillingAccountRefMapper,
  ResourceRefMapper,
  ServiceRefMapper,
  TargetProductSchemaMapper,
  AgreementItemRefMapper,
  RelatedProductOrderItemMapper,
  GeographicLocationRefOrValueMapper,
  GeographicSubAddressMapper,
  // Level 1 dependencies
  ProductTermMapper,
  ProductSpecificationRefMapper,
  RelatedPlaceRefOrValueMapper,
  // Level 2 dependencies
  PriceMapper,
  // Level 3 dependencies
  PriceAlterationMapper,
  // Level 4 dependencies
  ProductPriceMapper,
  // Level 5 dependencies
  ProductRefOrValueMapper,
  ProductRelationshipMapper,
];

@Module({
  providers: MAPPERS,
  exports: MAPPERS,
})
export class EntitiesModule {}
