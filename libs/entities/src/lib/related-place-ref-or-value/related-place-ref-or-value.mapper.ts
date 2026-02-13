import { Injectable } from '@nestjs/common';

import { RelatedPlaceRefOrValue as RelatedPlaceRefOrValueDTO } from '@commerce/dtos';

import { RelatedPlaceRefOrValue } from './related-place-ref-or-value.schema';
import { BaseTmfMapper } from '../base';
import { GeographicLocationRefOrValueMapper } from '../geographic-location-ref-or-value';
import { GeographicSubAddressMapper } from '../geographic-sub-address';

@Injectable()
export class RelatedPlaceRefOrValueMapper extends BaseTmfMapper<
  RelatedPlaceRefOrValue,
  RelatedPlaceRefOrValueDTO
> {
  constructor(
    private readonly geographicLocationRefOrValueMapper: GeographicLocationRefOrValueMapper,
    private readonly geographicSubAddressMapper: GeographicSubAddressMapper,
  ) {
    super();
  }

  toDTO(doc: RelatedPlaceRefOrValue): RelatedPlaceRefOrValueDTO {
    const dto: RelatedPlaceRefOrValueDTO = {
      role: doc.role,
    };

    if (doc.id) {
      dto.id = doc.id;
    }
    if (doc.href) {
      dto.href = doc.href;
    }
    if (doc.name) {
      dto.name = doc.name;
    }
    if (doc.city) {
      dto.city = doc.city;
    }
    if (doc.country) {
      dto.country = doc.country;
    }
    if (doc.geographicAddressType) {
      dto.geographicAddressType = doc.geographicAddressType;
    }
    if (doc.geographicLocation) {
      dto.geographicLocation = this.geographicLocationRefOrValueMapper.toDTO(
        doc.geographicLocation,
      );
    }
    if (doc.geographicSubAddress && doc.geographicSubAddress.length > 0) {
      dto.geographicSubAddress = this.geographicSubAddressMapper.toDTOs(
        doc.geographicSubAddress,
      );
    }
    if (doc.locality) {
      dto.locality = doc.locality;
    }
    if (doc.postcode) {
      dto.postcode = doc.postcode;
    }
    if (doc.stateOrProvince) {
      dto.stateOrProvince = doc.stateOrProvince;
    }
    if (doc.streetName) {
      dto.streetName = doc.streetName;
    }
    if (doc.streetNr) {
      dto.streetNr = doc.streetNr;
    }
    if (doc.streetNrLast) {
      dto.streetNrLast = doc.streetNrLast;
    }
    if (doc.streetNrLastSuffix) {
      dto.streetNrLastSuffix = doc.streetNrLastSuffix;
    }
    if (doc.streetNrSuffix) {
      dto.streetNrSuffix = doc.streetNrSuffix;
    }
    if (doc.streetSuffix) {
      dto.streetSuffix = doc.streetSuffix;
    }
    if (doc.streetType) {
      dto.streetType = doc.streetType;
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
