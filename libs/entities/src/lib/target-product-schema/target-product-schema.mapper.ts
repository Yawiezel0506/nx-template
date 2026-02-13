import { Injectable } from '@nestjs/common';

import { TargetProductSchema as TargetProductSchemaDTO } from '@commerce/dtos';

import { TargetProductSchema } from './target-product-schema.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class TargetProductSchemaMapper extends BaseTmfMapper<
  TargetProductSchema,
  TargetProductSchemaDTO
> {
  toDTO(doc: TargetProductSchema): TargetProductSchemaDTO {
    const dto: TargetProductSchemaDTO = {
      '@schemaLocation': doc['@schemaLocation'],
      '@type': doc['@type'],
    };

    if (doc['@baseType']) {
      dto['@baseType'] = doc['@baseType'];
    }

    return dto;
  }
}
