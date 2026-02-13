import { Injectable } from '@nestjs/common';

import { TaxItem as TaxItemDTO } from '@commerce/dtos';
import { BaseTmfMapper, MoneyMapper } from '@commerce/entities';

import { TaxItem } from '../../../db/schemas/tax-item.schema';

@Injectable()
export class TaxItemMapper extends BaseTmfMapper<TaxItem, TaxItemDTO> {
  constructor(private readonly moneyMapper: MoneyMapper) {
    super();
  }

  toDTO(doc: TaxItem): TaxItemDTO {
    const dto: TaxItemDTO = {};

    if (doc['@baseType']) {
      dto['@baseType'] = doc['@baseType'];
    }
    if (doc['@schemaLocation']) {
      dto['@schemaLocation'] = doc['@schemaLocation'];
    }
    if (doc['@type']) {
      dto['@type'] = doc['@type'];
    }
    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.id) {
      dto.id = doc.id;
    }
    if (doc.taxAmount) {
      dto.taxAmount = this.moneyMapper.toDTO(doc.taxAmount);
    }
    if (doc.taxCategory) {
      dto.taxCategory = doc.taxCategory;
    }
    if (doc.taxRate !== undefined) {
      dto.taxRate = doc.taxRate;
    }
    if (doc.taxName) {
      dto.taxName = doc.taxName;
    }

    return dto;
  }
}
