import { Injectable, forwardRef, Inject } from '@nestjs/common';

import { ProductRelationship as ProductRelationshipDTO } from '@commerce/dtos';

import { ProductRelationship } from './product-relationship.schema';
import { BaseTmfMapper } from '../base';
import { ProductRefOrValueMapper } from '../product-ref-or-value/product-ref-or-value.mapper';

@Injectable()
export class ProductRelationshipMapper extends BaseTmfMapper<
  ProductRelationship,
  ProductRelationshipDTO
> {
  constructor(
    @Inject(forwardRef(() => ProductRefOrValueMapper))
    private readonly productRefOrValueMapper: ProductRefOrValueMapper,
  ) {
    super();
  }

  toDTO(doc: ProductRelationship): ProductRelationshipDTO {
    const dto: ProductRelationshipDTO = {
      relationshipType: doc.relationshipType,
      product: this.productRefOrValueMapper.toDTO(doc.product),
    };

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
