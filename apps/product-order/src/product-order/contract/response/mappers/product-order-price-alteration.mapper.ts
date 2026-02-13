import { Injectable } from '@nestjs/common';

import { ProductOrderPriceAlteration as ProductOrderPriceAlterationDTO } from '@commerce/dtos';
import {
  PriceAlterationMapper,
  ProductOfferingPriceRefMapper,
} from '@commerce/entities';

import { ProductOrderPriceMapper } from './product-order-price.mapper';
import { ProductOrderPriceAlteration } from '../../../db/schemas/product-order-price-alteration.schema';

@Injectable()
export class ProductOrderPriceAlterationMapper extends PriceAlterationMapper {
  constructor(
    private readonly productOrderPriceMapper: ProductOrderPriceMapper,
    productOfferingPriceRefMapper: ProductOfferingPriceRefMapper,
  ) {
    super(productOrderPriceMapper, productOfferingPriceRefMapper);
  }

  override toDTO(
    doc: ProductOrderPriceAlteration,
  ): ProductOrderPriceAlterationDTO {
    const dto = super.toDTO(doc);
    // Override only the price field
    dto.price = this.productOrderPriceMapper.toDTO(doc.price);
    return dto;
  }
}
