import { Injectable } from '@nestjs/common';

import { ProductOrderItem as ProductOrderItemDTO } from '@commerce/dtos';
import {
  BaseTmfMapper,
  BillingAccountRefMapper,
  ProductOfferingRefMapper,
} from '@commerce/entities';

import { BaseReferenceMapper } from './base-reference.mapper';
import { OrderPriceMapper } from './order-price.mapper';
import { OrderTermMapper } from './order-term.mapper';
import { ProductOfferingQualificationItemRefMapper } from './product-offering-qualification-item-ref.mapper';
import { ProductOrderItemRelationshipMapper } from './product-order-item-relationship.mapper';
import { ProductOrderProductRefOrValueMapper } from './product-order-product-ref-or-value.mapper';
import { QuoteItemRefMapper } from './quote-item-ref.mapper';
import { ProductOrderItem } from '../../../db';

@Injectable()
export class ProductOrderItemMapper extends BaseTmfMapper<
  ProductOrderItem,
  ProductOrderItemDTO
> {
  constructor(
    private readonly orderPriceMapper: OrderPriceMapper,
    private readonly orderTermMapper: OrderTermMapper,
    private readonly productOrderItemRelationshipMapper: ProductOrderItemRelationshipMapper,
    private readonly productOrderProductRefOrValueMapper: ProductOrderProductRefOrValueMapper,
    private readonly productOfferingRefMapper: ProductOfferingRefMapper,
    private readonly productOfferingQualificationItemRefMapper: ProductOfferingQualificationItemRefMapper,
    private readonly quoteItemRefMapper: QuoteItemRefMapper,
    private readonly billingAccountRefMapper: BillingAccountRefMapper,
    private readonly baseReferenceMapper: BaseReferenceMapper,
  ) {
    super();
  }

  toDTO(doc: ProductOrderItem): ProductOrderItemDTO {
    const dto: ProductOrderItemDTO = {
      id: doc.id,
      action: doc.action,
      state: doc.state,
    };

    if (doc.quantity !== undefined) {
      dto.quantity = doc.quantity;
    }
    if (doc.appointment) {
      dto.appointment = this.baseReferenceMapper.toDTO(doc.appointment);
    }
    if (doc.billingAccount) {
      dto.billingAccount = this.billingAccountRefMapper.toDTO(
        doc.billingAccount,
      );
    }
    if (doc.itemPrice) {
      dto.itemPrice = this.orderPriceMapper.toDTOs(doc.itemPrice);
    }
    if (doc.itemTerm) {
      dto.itemTerm = this.orderTermMapper.toDTOs(doc.itemTerm);
    }
    if (doc.itemTotalPrice) {
      dto.itemTotalPrice = this.orderPriceMapper.toDTOs(doc.itemTotalPrice);
    }
    if (doc.payment) {
      dto.payment = this.baseReferenceMapper.toDTOs(doc.payment);
    }
    if (doc.product) {
      dto.product = this.productOrderProductRefOrValueMapper.toDTO(doc.product);
    }
    if (doc.productOffering) {
      dto.productOffering = this.productOfferingRefMapper.toDTO(
        doc.productOffering,
      );
    }
    if (doc.productOfferingQualificationItem) {
      dto.productOfferingQualificationItem =
        this.productOfferingQualificationItemRefMapper.toDTO(
          doc.productOfferingQualificationItem,
        );
    }
    if (doc.productOrderItem) {
      dto.productOrderItem = this.toDTOs(doc.productOrderItem);
    }
    if (doc.productOrderItemRelationship) {
      dto.productOrderItemRelationship =
        this.productOrderItemRelationshipMapper.toDTOs(
          doc.productOrderItemRelationship,
        );
    }
    if (doc.qualification) {
      dto.qualification = this.baseReferenceMapper.toDTOs(doc.qualification);
    }
    if (doc.quoteItem) {
      dto.quoteItem = this.quoteItemRefMapper.toDTO(doc.quoteItem);
    }
    if (doc['@baseType']) {
      dto['@baseType'] = doc['@baseType'];
    }
    if (doc['@schemaLocation']) {
      dto['@schemaLocation'] = doc['@schemaLocation'];
    }
    if (doc['@type']) {
      dto['@type'] = doc['@type'];
    }

    return dto;
  }
}
