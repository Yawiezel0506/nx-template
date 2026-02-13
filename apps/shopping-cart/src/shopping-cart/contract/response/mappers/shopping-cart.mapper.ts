import { Injectable } from '@nestjs/common';

import { ShoppingCart as ShoppingCartDTO } from '@commerce/dtos';
import {
  BaseTmfMapper,
  RelatedPartyMapper,
  TimePeriodMapper,
} from '@commerce/entities';
import { generateShoppingCartHref } from '@commerce/response';

import { CartItemMapper } from './cart-item.mapper';
import { CartPriceMapper } from './cart-price.mapper';
import { ContactMediumMapper } from './contact-medium.mapper';
import { ShoppingCart } from '../../../db/schemas';

@Injectable()
export class ShoppingCartMapper extends BaseTmfMapper<
  ShoppingCart,
  ShoppingCartDTO
> {
  constructor(
    private readonly cartItemMapper: CartItemMapper,
    private readonly cartPriceMapper: CartPriceMapper,
    private readonly contactMediumMapper: ContactMediumMapper,
    private readonly relatedPartyMapper: RelatedPartyMapper,
    private readonly timePeriodMapper: TimePeriodMapper,
  ) {
    super();
  }

  toDTO(doc: ShoppingCart): ShoppingCartDTO {
    const dto: ShoppingCartDTO = {
      id: doc.id,
      href: generateShoppingCartHref(doc.id),
    };

    if (doc.cartItem) {
      dto.cartItem = this.cartItemMapper.toDTOs(doc.cartItem);
    }
    if (doc.cartTotalPrice) {
      dto.cartTotalPrice = this.cartPriceMapper.toDTOs(doc.cartTotalPrice);
    }
    if (doc.contactMedium) {
      dto.contactMedium = this.contactMediumMapper.toDTOs(doc.contactMedium);
    }
    if (doc.relatedParty) {
      dto.relatedParty = this.relatedPartyMapper.toDTOs(doc.relatedParty);
    }
    if (doc.validFor) {
      dto.validFor = this.timePeriodMapper.toDTO(doc.validFor);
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
