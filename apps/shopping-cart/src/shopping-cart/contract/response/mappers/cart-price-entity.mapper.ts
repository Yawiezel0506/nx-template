import { Injectable } from '@nestjs/common';

import { Price as PriceDTO } from '@commerce/dtos';
import { BaseTmfMapper, MoneyMapper } from '@commerce/entities';

import { CartPriceEntity } from '../../../db/schemas';

@Injectable()
export class CartPriceEntityMapper extends BaseTmfMapper<
  CartPriceEntity,
  PriceDTO
> {
  constructor(private readonly moneyMapper: MoneyMapper) {
    super();
  }

  toDTO(doc: CartPriceEntity): PriceDTO {
    const dto: PriceDTO = {};

    if (doc.percentage !== undefined) {
      dto.percentage = doc.percentage;
    }
    if (doc.taxRate !== undefined) {
      dto.taxRate = doc.taxRate;
    }
    if (doc.dutyFreeAmount) {
      dto.dutyFreeAmount = this.moneyMapper.toDTO(doc.dutyFreeAmount);
    }
    if (doc.taxIncludedAmount) {
      dto.taxIncludedAmount = this.moneyMapper.toDTO(doc.taxIncludedAmount);
    }
    // Note: CartPriceEntity does not have tax field - shopping cart doesn't calculate taxes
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
