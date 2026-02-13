import { Injectable } from '@nestjs/common';

import { Price as PriceDTO } from '@commerce/dtos';

import { Price } from './price.schema';
import { BaseTmfMapper } from '../base';
import { MoneyMapper } from '../money';

@Injectable()
export class PriceMapper extends BaseTmfMapper<Price, PriceDTO> {
  constructor(private readonly moneyMapper: MoneyMapper) {
    super();
  }

  toDTO(doc: Price): PriceDTO {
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
