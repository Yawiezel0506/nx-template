import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import type { CartItem } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import type { ShoppingCartDocument } from '../../db';

@Injectable()
export class ItemMergeService {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(this.constructor.name);
  }

  addItem(
    document: ShoppingCartDocument,
    newItem: CartItem,
  ): ShoppingCartDocument {
    if (!document.cartItem) {
      document.cartItem = [];
    }

    if (
      newItem.id &&
      document.cartItem.some((item) => item.id === newItem.id)
    ) {
      throw new BadRequestException(
        `Cart item with id ${newItem.id} already exists`,
      );
    }

    document.cartItem.push(newItem);
    return document;
  }

  updateItem(
    document: ShoppingCartDocument,
    itemId: string,
    updatePayload: Partial<CartItem>,
  ): ShoppingCartDocument {
    if (!document.cartItem || document.cartItem.length === 0) {
      throw new NotFoundException(`Cart item ${itemId} not found`);
    }

    const itemIndex = document.cartItem.findIndex((item) => item.id === itemId);
    if (itemIndex === -1) {
      throw new NotFoundException(`Cart item ${itemId} not found`);
    }

    Object.assign(document.cartItem[itemIndex], updatePayload);
    document.markModified('cartItem');

    return document;
  }

  deleteItem(
    document: ShoppingCartDocument,
    itemId: string,
  ): ShoppingCartDocument {
    if (!document.cartItem || document.cartItem.length === 0) {
      throw new NotFoundException(`Cart item ${itemId} not found`);
    }

    const itemIndex = document.cartItem.findIndex((item) => item.id === itemId);
    if (itemIndex === -1) {
      throw new NotFoundException(`Cart item ${itemId} not found`);
    }

    document.cartItem.splice(itemIndex, 1);
    document.markModified('cartItem');
    return document;
  }
}
