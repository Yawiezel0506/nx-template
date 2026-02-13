import { Injectable } from '@nestjs/common';

import { GeographicSubAddress as GeographicSubAddressDTO } from '@commerce/dtos';

import { GeographicSubAddress } from './geographic-sub-address.schema';
import { BaseTmfMapper } from '../base';

@Injectable()
export class GeographicSubAddressMapper extends BaseTmfMapper<
  GeographicSubAddress,
  GeographicSubAddressDTO
> {
  toDTO(doc: GeographicSubAddress): GeographicSubAddressDTO {
    const dto: GeographicSubAddressDTO = {
      id: doc.id,
      href: doc.href,
      name: doc.name,
      '@referredType': doc['@referredType'],
    };

    if (doc.buildingName) {
      dto.buildingName = doc.buildingName;
    }
    if (doc.levelNumber) {
      dto.levelNumber = doc.levelNumber;
    }
    if (doc.levelType) {
      dto.levelType = doc.levelType;
    }
    if (doc.privateStreetName) {
      dto.privateStreetName = doc.privateStreetName;
    }
    if (doc.privateStreetNumber) {
      dto.privateStreetNumber = doc.privateStreetNumber;
    }
    if (doc.subAddressType) {
      dto.subAddressType = doc.subAddressType;
    }
    if (doc.subUnitNumber) {
      dto.subUnitNumber = doc.subUnitNumber;
    }
    if (doc.subUnitType) {
      dto.subUnitType = doc.subUnitType;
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
