import { Injectable } from '@nestjs/common';

import { CartItem as CartItemDTO } from '@commerce/dtos';
import {
  BaseTmfMapper,
  NoteMapper,
  ProductOfferingRefMapper,
  ProductRefOrValueMapper,
} from '@commerce/entities';

import { CartItemRelationshipMapper } from './cart-item-relationship.mapper';
import { CartPriceMapper } from './cart-price.mapper';
import { CartTermMapper } from './cart-term.mapper';
import { CartItem } from '../../../db/schemas';

@Injectable()
export class CartItemMapper extends BaseTmfMapper<CartItem, CartItemDTO> {
  constructor(
    private readonly cartPriceMapper: CartPriceMapper,
    private readonly cartTermMapper: CartTermMapper,
    private readonly cartItemRelationshipMapper: CartItemRelationshipMapper,
    private readonly noteMapper: NoteMapper,
    private readonly productRefOrValueMapper: ProductRefOrValueMapper,
    private readonly productOfferingRefMapper: ProductOfferingRefMapper,
  ) {
    super();
  }

  toDTO(doc: CartItem): CartItemDTO {
    const dto: CartItemDTO = {
      id: doc.id,
      action: doc.action,
    };

    if (doc.quantity !== undefined) {
      dto.quantity = doc.quantity;
    }
    if (doc.itemTotalPrice) {
      dto.itemTotalPrice = this.cartPriceMapper.toDTOs(doc.itemTotalPrice);
    }
    if (doc.cartItem) {
      dto.cartItem = this.toDTOs(doc.cartItem);
    }
    if (doc.cartItemRelationship) {
      dto.cartItemRelationship = this.cartItemRelationshipMapper.toDTOs(
        doc.cartItemRelationship,
      );
    }
    if (doc.itemPrice) {
      dto.itemPrice = this.cartPriceMapper.toDTOs(doc.itemPrice);
    }
    if (doc.itemTerm) {
      dto.itemTerm = this.cartTermMapper.toDTOs(doc.itemTerm);
    }
    if (doc.note) {
      dto.note = this.noteMapper.toDTOs(doc.note);
    }
    if (doc.product) {
      dto.product = this.productRefOrValueMapper.toDTO(doc.product);
    }
    if (doc.productOffering) {
      dto.productOffering = this.productOfferingRefMapper.toDTO(
        doc.productOffering,
      );
    }
    if (doc.status) {
      dto.status = doc.status;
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
