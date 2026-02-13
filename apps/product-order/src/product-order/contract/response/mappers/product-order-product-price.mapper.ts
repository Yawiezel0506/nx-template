import { Injectable } from '@nestjs/common';

import { ProductOrderProductPrice as ProductOrderProductPriceDTO } from '@commerce/dtos';
import {
  BillingAccountRefMapper,
  ProductOfferingPriceRefMapper,
  ProductPriceMapper,
} from '@commerce/entities';

import { ProductOrderPriceAlterationMapper } from './product-order-price-alteration.mapper';
import { ProductOrderPriceMapper } from './product-order-price.mapper';
import { ProductOrderProductPrice } from '../../../db/schemas/product-order-product-price.schema';

@Injectable()
export class ProductOrderProductPriceMapper extends ProductPriceMapper {
  constructor(
    private readonly productOrderPriceMapper: ProductOrderPriceMapper,
    billingAccountRefMapper: BillingAccountRefMapper,
    productOfferingPriceRefMapper: ProductOfferingPriceRefMapper,
    private readonly productOrderPriceAlterationMapper: ProductOrderPriceAlterationMapper,
  ) {
    super(
      productOrderPriceMapper, // ProductOrderPriceMapper extends PriceMapper
      billingAccountRefMapper,
      productOfferingPriceRefMapper,
      productOrderPriceAlterationMapper, // ProductOrderPriceAlterationMapper extends PriceAlterationMapper
    );
  }

  override toDTO(doc: ProductOrderProductPrice): ProductOrderProductPriceDTO {
    const dto = super.toDTO(doc);
    // Override only the fields that differ
    dto.price = this.productOrderPriceMapper.toDTO(doc.price);
    if (doc.productPriceAlteration) {
      dto.productPriceAlteration =
        this.productOrderPriceAlterationMapper.toDTOs(
          doc.productPriceAlteration,
        );
    }
    return dto;
  }
}
