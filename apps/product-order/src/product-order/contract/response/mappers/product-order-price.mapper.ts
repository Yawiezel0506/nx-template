import { Injectable } from '@nestjs/common';

import { ProductOrderPrice as ProductOrderPriceDTO } from '@commerce/dtos';
import { MoneyMapper, PriceMapper } from '@commerce/entities';

import { TaxItemMapper } from './tax-item.mapper';
import { ProductOrderPrice } from '../../../db/schemas/product-order-price.schema';

@Injectable()
export class ProductOrderPriceMapper extends PriceMapper {
  constructor(
    moneyMapper: MoneyMapper,
    private readonly taxItemMapper: TaxItemMapper,
  ) {
    super(moneyMapper);
  }

  override toDTO(doc: ProductOrderPrice): ProductOrderPriceDTO {
    const baseDto = super.toDTO(doc);
    const dto: ProductOrderPriceDTO = { ...baseDto };

    if (doc.tax) {
      dto.tax = this.taxItemMapper.toDTOs(doc.tax);
    }

    return dto;
  }
}
