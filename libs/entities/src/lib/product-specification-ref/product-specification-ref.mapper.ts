import { Injectable } from '@nestjs/common';

import { ProductSpecificationRef as ProductSpecificationRefDTO } from '@commerce/dtos';

import { ProductSpecificationRef } from './product-specification-ref.schema';
import { BaseTmfMapper } from '../base';
import { TargetProductSchemaMapper } from '../target-product-schema';

@Injectable()
export class ProductSpecificationRefMapper extends BaseTmfMapper<
  ProductSpecificationRef,
  ProductSpecificationRefDTO
> {
  constructor(
    private readonly targetProductSchemaMapper: TargetProductSchemaMapper,
  ) {
    super();
  }

  toDTO(doc: ProductSpecificationRef): ProductSpecificationRefDTO {
    const dto: ProductSpecificationRefDTO = {
      id: doc.id,
    };

    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.version) {
      dto.version = doc.version;
    }
    if (doc.targetProductSchema) {
      dto.targetProductSchema = this.targetProductSchemaMapper.toDTO(
        doc.targetProductSchema,
      );
    }
    if (doc['@referredType']) {
      dto['@referredType'] = doc['@referredType'];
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
