import { Injectable } from '@nestjs/common';

import { ProductRefOrValue as ProductRefOrValueDTO } from '@commerce/dtos';

import { ProductRefOrValue } from './product-ref-or-value.schema';
import { BaseTmfMapper } from '../base';
import { CharacteristicMapper } from '../characteristic';
import { ProductOfferingRefMapper } from '../product-offering-ref';
import { ProductPriceMapper } from '../product-price';
import { ResourceRefMapper } from '../resource-ref';

@Injectable()
export class ProductRefOrValueMapper extends BaseTmfMapper<
  ProductRefOrValue,
  ProductRefOrValueDTO
> {
  constructor(
    private readonly characteristicMapper: CharacteristicMapper,
    private readonly productOfferingRefMapper: ProductOfferingRefMapper,
    private readonly resourceRefMapper: ResourceRefMapper,
    private readonly productPriceMapper: ProductPriceMapper,
  ) {
    super();
  }

  toDTO(doc: ProductRefOrValue): ProductRefOrValueDTO {
    const dto: ProductRefOrValueDTO = {};

    if (doc.id) {
      dto.id = doc.id;
    }
    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.description) {
      dto.description = doc.description;
    }
    if (doc.isBundle !== undefined) {
      dto.isBundle = doc.isBundle;
    }
    if (doc.isCustomerVisible !== undefined) {
      dto.isCustomerVisible = doc.isCustomerVisible;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.orderDate) {
      dto.orderDate = doc.orderDate;
    }
    if (doc.productSerialNumber) {
      dto.productSerialNumber = doc.productSerialNumber;
    }
    if (doc.startDate) {
      dto.startDate = doc.startDate;
    }
    if (doc.terminationDate) {
      dto.terminationDate = doc.terminationDate;
    }
    if (doc.status) {
      dto.status = doc.status;
    }
    if (doc.productCharacteristic && doc.productCharacteristic.length > 0) {
      dto.productCharacteristic = this.characteristicMapper.toDTOs(
        doc.productCharacteristic,
      );
    }
    if (doc.productOffering) {
      dto.productOffering = this.productOfferingRefMapper.toDTO(
        doc.productOffering,
      );
    }
    if (doc.realizingResource && doc.realizingResource.length > 0) {
      dto.realizingResource = this.resourceRefMapper.toDTOs(
        doc.realizingResource,
      );
    }
    if (doc.productPrice && doc.productPrice.length > 0) {
      dto.productPrice = this.productPriceMapper.toDTOs(doc.productPrice);
    }
    // Recursive field - use this.toDTOs() for nested products
    if (doc.product && doc.product.length > 0) {
      dto.product = this.toDTOs(doc.product);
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
    if (doc['@referredType']) {
      dto['@referredType'] = doc['@referredType'];
    }

    return dto;
  }
}
