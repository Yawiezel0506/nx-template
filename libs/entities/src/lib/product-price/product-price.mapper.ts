import { Injectable } from '@nestjs/common';

import { ProductPrice as ProductPriceDTO } from '@commerce/dtos';

import { ProductPrice } from './product-price.schema';
import { BaseTmfMapper } from '../base';
import { BillingAccountRefMapper } from '../billing-account-ref';
import { PriceMapper } from '../price';
import { PriceAlterationMapper } from '../price-alteration';
import { ProductOfferingPriceRefMapper } from '../product-offering-price-ref';

@Injectable()
export class ProductPriceMapper extends BaseTmfMapper<
  ProductPrice,
  ProductPriceDTO
> {
  constructor(
    private readonly priceMapper: PriceMapper,
    private readonly billingAccountRefMapper: BillingAccountRefMapper,
    private readonly productOfferingPriceRefMapper: ProductOfferingPriceRefMapper,
    private readonly priceAlterationMapper: PriceAlterationMapper,
  ) {
    super();
  }

  toDTO(doc: ProductPrice): ProductPriceDTO {
    const dto: ProductPriceDTO = {
      priceType: doc.priceType,
      price: this.priceMapper.toDTO(doc.price),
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
    if (doc.unitOfMeasure) {
      dto.unitOfMeasure = doc.unitOfMeasure;
    }
    if (doc.billingAccount) {
      dto.billingAccount = this.billingAccountRefMapper.toDTO(
        doc.billingAccount,
      );
    }
    if (doc.productOfferingPrice) {
      dto.productOfferingPrice = this.productOfferingPriceRefMapper.toDTO(
        doc.productOfferingPrice,
      );
    }
    if (doc.productPriceAlteration) {
      dto.productPriceAlteration = this.priceAlterationMapper.toDTOs(
        doc.productPriceAlteration,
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
