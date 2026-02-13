import { Injectable } from '@nestjs/common';

import { ProductOrder as ProductOrderDTO } from '@commerce/dtos';
import {
  BaseTmfMapper,
  BillingAccountRefMapper,
  NoteMapper,
  RelatedPartyMapper,
} from '@commerce/entities';
import { generateProductOrderHref } from '@commerce/response';

import { AgreementRefMapper } from './agreement-ref.mapper';
import { BaseReferenceMapper } from './base-reference.mapper';
import { OrderPriceMapper } from './order-price.mapper';
import { ProductOrderItemMapper } from './product-order-item.mapper';
import { ProductOrder } from '../../../db';

@Injectable()
export class ProductOrderMapper extends BaseTmfMapper<
  ProductOrder,
  ProductOrderDTO
> {
  constructor(
    private readonly productOrderItemMapper: ProductOrderItemMapper,
    private readonly orderPriceMapper: OrderPriceMapper,
    private readonly relatedPartyMapper: RelatedPartyMapper,
    private readonly noteMapper: NoteMapper,
    private readonly agreementRefMapper: AgreementRefMapper,
    private readonly billingAccountRefMapper: BillingAccountRefMapper,
    private readonly baseReferenceMapper: BaseReferenceMapper,
  ) {
    super();
  }

  toDTO(doc: ProductOrder): ProductOrderDTO {
    const dto: ProductOrderDTO = {
      id: doc.id,
      href: generateProductOrderHref(doc.id),
      orderDate: doc.orderDate,
      state: doc.state,
      productOrderItem: this.productOrderItemMapper.toDTOs(
        doc.productOrderItem,
      ),
    };

    if (doc.cancellationDate) {
      dto.cancellationDate = doc.cancellationDate;
    }
    if (doc.cancellationReason) {
      dto.cancellationReason = doc.cancellationReason;
    }
    if (doc.category) {
      dto.category = doc.category;
    }
    if (doc.completionDate) {
      dto.completionDate = doc.completionDate;
    }
    if (doc.description) {
      dto.description = doc.description;
    }
    if (doc.expectedCompletionDate) {
      dto.expectedCompletionDate = doc.expectedCompletionDate;
    }
    if (doc.externalId) {
      dto.externalId = doc.externalId;
    }
    if (doc.notificationContact) {
      dto.notificationContact = doc.notificationContact;
    }
    if (doc.priority) {
      dto.priority = doc.priority;
    }
    if (doc.requestedCompletionDate) {
      dto.requestedCompletionDate = doc.requestedCompletionDate;
    }
    if (doc.requestedStartDate) {
      dto.requestedStartDate = doc.requestedStartDate;
    }
    if (doc.orderTotalPrice) {
      dto.orderTotalPrice = this.orderPriceMapper.toDTOs(doc.orderTotalPrice);
    }
    if (doc.relatedParty) {
      dto.relatedParty = this.relatedPartyMapper.toDTOs(doc.relatedParty);
    }
    if (doc.note) {
      dto.note = this.noteMapper.toDTOs(doc.note);
    }
    if (doc.agreement) {
      dto.agreement = this.agreementRefMapper.toDTOs(doc.agreement);
    }
    if (doc.billingAccount) {
      dto.billingAccount = this.billingAccountRefMapper.toDTO(
        doc.billingAccount,
      );
    }
    if (doc.channel) {
      dto.channel = this.baseReferenceMapper.toDTOs(doc.channel);
    }
    if (doc.payment) {
      dto.payment = this.baseReferenceMapper.toDTOs(doc.payment);
    }
    if (doc.productOfferingQualification) {
      dto.productOfferingQualification = this.baseReferenceMapper.toDTOs(
        doc.productOfferingQualification,
      );
    }
    if (doc.quote) {
      dto.quote = this.baseReferenceMapper.toDTOs(doc.quote);
    }
    if (doc.isAcknowledged !== undefined) {
      dto.isAcknowledged = doc.isAcknowledged;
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
