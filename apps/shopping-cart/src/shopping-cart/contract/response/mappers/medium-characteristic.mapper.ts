import { Injectable } from '@nestjs/common';

import { MediumCharacteristic as MediumCharacteristicDTO } from '@commerce/dtos';
import { BaseTmfMapper } from '@commerce/entities';

import { MediumCharacteristic } from '../../../db/schemas';

@Injectable()
export class MediumCharacteristicMapper extends BaseTmfMapper<
  MediumCharacteristic,
  MediumCharacteristicDTO
> {
  toDTO(doc: MediumCharacteristic): MediumCharacteristicDTO {
    const dto: MediumCharacteristicDTO = {};

    if (doc.city) {
      dto.city = doc.city;
    }
    if (doc.contactType) {
      dto.contactType = doc.contactType;
    }
    if (doc.country) {
      dto.country = doc.country;
    }
    if (doc.emailAddress) {
      dto.emailAddress = doc.emailAddress;
    }
    if (doc.faxNumber) {
      dto.faxNumber = doc.faxNumber;
    }
    if (doc.phoneNumber) {
      dto.phoneNumber = doc.phoneNumber;
    }
    if (doc.postCode) {
      dto.postCode = doc.postCode;
    }
    if (doc.socialNetworkId) {
      dto.socialNetworkId = doc.socialNetworkId;
    }
    if (doc.stateOrProvince) {
      dto.stateOrProvince = doc.stateOrProvince;
    }
    if (doc.street1) {
      dto.street1 = doc.street1;
    }
    if (doc.street2) {
      dto.street2 = doc.street2;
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
