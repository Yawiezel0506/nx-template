import { Injectable } from '@nestjs/common';

import { OrderPrice as OrderPriceDTO } from '@commerce/dtos';
import {
  BaseTmfMapper,
  BillingAccountRefMapper,
  ProductOfferingPriceRefMapper,
} from '@commerce/entities';

import { ProductOrderPriceAlterationMapper } from './product-order-price-alteration.mapper';
import { ProductOrderPriceMapper } from './product-order-price.mapper';
import { OrderPrice } from '../../../db/schemas';

@Injectable()
export class OrderPriceMapper extends BaseTmfMapper<OrderPrice, OrderPriceDTO> {
  constructor(
    private readonly productOrderPriceMapper: ProductOrderPriceMapper,
    private readonly productOrderPriceAlterationMapper: ProductOrderPriceAlterationMapper,
    private readonly productOfferingPriceRefMapper: ProductOfferingPriceRefMapper,
    private readonly billingAccountRefMapper: BillingAccountRefMapper,
  ) {
    super();
  }

  toDTO(doc: OrderPrice): OrderPriceDTO {
    const dto: OrderPriceDTO = {
      priceType: doc.priceType,
    };

    if (doc.description) {
      dto.description = doc.description;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.recurringChargePeriod) {
      dto.recurringChargePeriod = doc.recurringChargePeriod;
    }
    if (doc.recurringChargePeriodLength !== undefined) {
      dto.recurringChargePeriodLength = doc.recurringChargePeriodLength;
    }
    if (doc.unitOfMeasure) {
      dto.unitOfMeasure = doc.unitOfMeasure;
    }
    if (doc.billingAccount) {
      dto.billingAccount = this.billingAccountRefMapper.toDTO(
        doc.billingAccount,
      );
    }
    if (doc.price) {
      dto.price = this.productOrderPriceMapper.toDTO(doc.price);
    }
    if (doc.priceAlteration) {
      dto.priceAlteration = this.productOrderPriceAlterationMapper.toDTOs(
        doc.priceAlteration,
      );
    }
    if (doc.productOfferingPrice) {
      dto.productOfferingPrice = this.productOfferingPriceRefMapper.toDTO(
        doc.productOfferingPrice,
      );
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
