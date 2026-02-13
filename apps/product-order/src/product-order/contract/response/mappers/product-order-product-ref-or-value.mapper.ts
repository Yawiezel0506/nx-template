import { Injectable } from '@nestjs/common';

import { ProductRefOrValue as ProductRefOrValueDTO } from '@commerce/dtos';
import {
  CharacteristicMapper,
  ProductOfferingRefMapper,
  ProductRefOrValueMapper,
  ResourceRefMapper,
} from '@commerce/entities';

import { ProductOrderProductPriceMapper } from './product-order-product-price.mapper';
import { ProductOrderProductRefOrValue } from '../../../db/schemas/product-order-product-ref-or-value.schema';

@Injectable()
export class ProductOrderProductRefOrValueMapper extends ProductRefOrValueMapper {
  constructor(
    characteristicMapper: CharacteristicMapper,
    productOfferingRefMapper: ProductOfferingRefMapper,
    resourceRefMapper: ResourceRefMapper,
    private readonly productOrderProductPriceMapper: ProductOrderProductPriceMapper,
  ) {
    super(
      characteristicMapper,
      productOfferingRefMapper,
      resourceRefMapper,
      productOrderProductPriceMapper,
    );
  }

  override toDTO(doc: ProductOrderProductRefOrValue): ProductRefOrValueDTO {
    const dto = super.toDTO(doc);
    // Override only the fields that differ
    if (doc.productPrice) {
      dto.productPrice = this.productOrderProductPriceMapper.toDTOs(
        doc.productPrice,
      );
    }
    if (doc.product) {
      dto.product = this.toDTOs(doc.product); // Recursive mapping
    }
    return dto;
  }
}
