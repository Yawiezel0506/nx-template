import { Injectable } from '@nestjs/common';

import { cloneDeep } from 'lodash';
import { FlattenMaps } from 'mongoose';

import { ShoppingCart as ShoppingCartDto } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { generateShoppingCartHref } from '@commerce/response';

import {
  ShoppingCartDocument,
  ShoppingCartDocumentPOJO,
  ShoppingCart,
} from '../db';

export type ShoppingCartMapperSource =
  | ShoppingCartDocument
  | FlattenMaps<ShoppingCartDocumentPOJO>;

@Injectable()
export class ShoppingCartDbDocToShoppingCartDtoMapper {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(this.constructor.name);
  }
  /**
   * Maps a ShoppingCart database document or lean result to a ShoppingCart DTO.
   * Transforms all fields from the Mongoose document to the DTO format,
   * excluding internal fields like _channelId and _expiresAt.
   *
   * @param source - The ShoppingCart document or lean result from the database (readonly to prevent mutations)
   * @returns ShoppingCart - The mapped ShoppingCart DTO with all fields populated
   */
  map(source: Readonly<ShoppingCart>): ShoppingCartDto {
    this.logger.info('Mapping shopping cart document to DTO', {
      cartId: source.id,
    });

    this.logger.silly('Source shopping cart document', {
      source: source,
    });
    const result: ShoppingCartDto = {
      id: source.id,
      href: generateShoppingCartHref(source.id),
      cartItem: this.safeClone(source.cartItem),
      cartTotalPrice: this.safeClone(source.cartTotalPrice),
      contactMedium: this.safeClone(source.contactMedium),
      relatedParty: this.safeClone(source.relatedParty),
      validFor: this.safeClone(source.validFor),
      '@baseType': source['@baseType'],
      '@schemaLocation': source['@schemaLocation'],
      '@type': source['@type'],
    };

    this.logger.silly('Mapped shopping cart DTO result', {
      result,
    });

    return result;
  }

  private safeClone<T>(value: T): T {
    if (value === undefined || value === null) {
      return value;
    }
    return cloneDeep(value);
  }
}
