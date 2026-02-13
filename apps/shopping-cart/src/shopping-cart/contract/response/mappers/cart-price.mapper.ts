import { Injectable } from '@nestjs/common';

import { CartPrice as CartPriceDTO } from '@commerce/dtos';
import {
  BaseTmfMapper,
  PriceAlterationMapper,
  ProductOfferingPriceRefMapper,
} from '@commerce/entities';

import { CartPriceEntityMapper } from './cart-price-entity.mapper';
import { CartPrice } from '../../../db/schemas';

@Injectable()
export class CartPriceMapper extends BaseTmfMapper<CartPrice, CartPriceDTO> {
  constructor(
    private readonly cartPriceEntityMapper: CartPriceEntityMapper,
    private readonly priceAlterationMapper: PriceAlterationMapper,
    private readonly productOfferingPriceRefMapper: ProductOfferingPriceRefMapper,
  ) {
    super();
  }

  toDTO(doc: CartPrice): CartPriceDTO {
    const dto: CartPriceDTO = {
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
    if (doc.price) {
      dto.price = this.cartPriceEntityMapper.toDTO(doc.price);
    }
    if (doc.priceAlteration) {
      dto.priceAlteration = this.priceAlterationMapper.toDTOs(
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
