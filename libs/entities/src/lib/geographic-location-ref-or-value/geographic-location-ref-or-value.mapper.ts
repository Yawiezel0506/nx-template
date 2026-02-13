import { Injectable } from '@nestjs/common';

import { GeographicLocationRefOrValue as GeographicLocationRefOrValueDTO } from '@commerce/dtos';

import { GeographicLocationRefOrValue } from './geographic-location-ref-or-value.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class GeographicLocationRefOrValueMapper extends BaseTmfMapper<
  GeographicLocationRefOrValue,
  GeographicLocationRefOrValueDTO
> {
  toDTO(doc: GeographicLocationRefOrValue): GeographicLocationRefOrValueDTO {
    const dto: GeographicLocationRefOrValueDTO = {
      id: doc.id,
      href: doc.href,
      name: doc.name,
      '@referredType': doc['@referredType'],
    };

    if (doc.role) {
      dto.role = doc.role;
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
