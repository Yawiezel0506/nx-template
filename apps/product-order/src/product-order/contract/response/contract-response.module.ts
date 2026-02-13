import { Module } from '@nestjs/common';

import { EntitiesModule } from '@commerce/entities';

import {
  AgreementRefMapper,
  BaseReferenceMapper,
  CancelProductOrderMapper,
  OrderPriceMapper,
  OrderTermMapper,
  ProductOfferingQualificationItemRefMapper,
  ProductOrderItemRelationshipMapper,
  ProductOrderItemMapper,
  ProductOrderMapper,
  ProductOrderPriceAlterationMapper,
  ProductOrderPriceMapper,
  ProductOrderProductPriceMapper,
  ProductOrderProductRefOrValueMapper,
  QuoteItemRefMapper,
  TaxItemMapper,
} from './mappers';

const MAPPERS = [
  BaseReferenceMapper,
  AgreementRefMapper,
  CancelProductOrderMapper,
  ProductOrderItemRelationshipMapper,
  OrderTermMapper,
  TaxItemMapper,
  ProductOrderPriceMapper,
  ProductOrderPriceAlterationMapper,
  ProductOrderProductPriceMapper,
  ProductOrderProductRefOrValueMapper,
  OrderPriceMapper,
  QuoteItemRefMapper,
  ProductOfferingQualificationItemRefMapper,
  ProductOrderItemMapper,
  ProductOrderMapper,
];

@Module({
  imports: [EntitiesModule],
  providers: [...MAPPERS],
  exports: [...MAPPERS],
})
export class ContractResponseModule {}
