import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { SequencesClient } from '@commerce/connectX-gateway';
import {
  CartItem,
  ProductOrderItem_Create,
  ProductOrderItemStateEnum,
  ProductOrderStateEnum,
  ShoppingCart,
} from '@commerce/dtos';
import { PatchMergeService } from '@commerce/patch';

import { ProductOrder as ProductOrderSchema } from '../db';
import { AcknowledgePolicy } from './modules/acknowledgement';

import type { ProductOrderDocument, ProductOrderItem } from '../db';
import type { AcknowledgePolicyResult } from './modules/acknowledgement/types';

/**
 * Constructs and mutates product order objects for persistence.
 * Creation uses fromCart; mutations use verb methods
 * (applyUpdate, addItem, updateItem, removeItem). May mutate Mongo documents in place.
 */
@Injectable()
export class ProductOrderAssembler {
  constructor(
    private readonly sequencesClient: SequencesClient,
    private readonly acknowledgePolicy: AcknowledgePolicy,
  ) {}

  /**
   * Builds a new product order (plain object) from a shopping cart.
   * @param cart - Validated cart with cartItem array
   * @param tenantId - Tenant identifier for sequence generation
   * @returns New product order with id, orderDate, state Draft, and items mapped from cart
   */
  async fromCart(
    cart: ShoppingCart & { cartItem: CartItem[] },
    tenantId: string,
  ): Promise<ProductOrderSchema> {
    const id = await this.sequencesClient.getNext(tenantId, 'product_order');
    const orderDate = new Date().toISOString();
    const productOrderItem = this.mapCartItemsToProductOrderItems(
      cart.cartItem,
    );

    return {
      id,
      orderDate,
      state: ProductOrderStateEnum.Draft,
      productOrderItem,
      relatedParty: cart.relatedParty,
    };
  }

  /**
   * Applies a PATCH/merge update to a product order document in place.
   * @param document - Mongo product order document to mutate
   * @param updatePayload - Patch payload (merge or JSON Patch operations)
   * @param contentTypeHeader - Content-Type for patch interpretation (e.g. application/merge-patch+json)
   * @returns The same document after mutation
   */
  applyUpdate(
    document: ProductOrderDocument,
    updatePayload: Parameters<typeof PatchMergeService.mergeDocument>[1],
    contentTypeHeader: string | undefined,
  ): ProductOrderDocument {
    PatchMergeService.mergeDocument(
      document as Parameters<typeof PatchMergeService.mergeDocument>[0],
      updatePayload,
      contentTypeHeader,
    );
    return document;
  }

  /**
   * Appends a product order item to the document's productOrderItem array.
   * @param document - Mongo product order document to mutate
   * @param item - Product order item to add
   * @returns The same document after mutation
   * @throws BadRequestException if an item with the same id already exists
   */
  addItem(
    document: ProductOrderDocument,
    item: ProductOrderItem,
  ): ProductOrderDocument {
    if (!document.productOrderItem) {
      document.productOrderItem = [];
    }

    if (document.productOrderItem.some((existing) => existing.id === item.id)) {
      throw new BadRequestException(
        `Product order item with id ${item.id} already exists`,
      );
    }

    document.productOrderItem.push(item);
    return document;
  }

  /**
   * Updates an existing product order item by id with a partial payload.
   * @param document - Mongo product order document to mutate
   * @param itemId - Id of the item to update
   * @param updatePayload - Partial fields to merge into the item
   * @returns The same document after mutation
   * @throws NotFoundException if the item is not found
   */
  updateItem(
    document: ProductOrderDocument,
    itemId: string,
    updatePayload: Partial<ProductOrderItem>,
  ): ProductOrderDocument {
    if (!document.productOrderItem || document.productOrderItem.length === 0) {
      throw new NotFoundException(`Product order item ${itemId} not found`);
    }

    const itemIndex = document.productOrderItem.findIndex(
      (item) => item.id === itemId,
    );
    if (itemIndex === -1) {
      throw new NotFoundException(`Product order item ${itemId} not found`);
    }

    Object.assign(document.productOrderItem[itemIndex], updatePayload);
    document.markModified('productOrderItem');

    return document;
  }

  /**
   * Removes a product order item by id from the document's productOrderItem array.
   * @param document - Mongo product order document to mutate
   * @param itemId - Id of the item to remove
   * @returns The same document after mutation
   * @throws NotFoundException if the item is not found
   */
  removeItem(
    document: ProductOrderDocument,
    itemId: string,
  ): ProductOrderDocument {
    if (!document.productOrderItem || document.productOrderItem.length === 0) {
      throw new NotFoundException(`Product order item ${itemId} not found`);
    }

    const itemIndex = document.productOrderItem.findIndex(
      (item) => item.id === itemId,
    );
    if (itemIndex === -1) {
      throw new NotFoundException(`Product order item ${itemId} not found`);
    }

    document.productOrderItem.splice(itemIndex, 1);
    document.markModified('productOrderItem');
    return document;
  }

  /**
   * Evaluates acknowledgement policy and mutates document if allowed.
   * Always sets isAcknowledged to true; sets state to 'acknowledged' when canAcknowledge is true.
   */
  async acknowledge(
    document: ProductOrderDocument,
  ): Promise<AcknowledgePolicyResult> {
    const result = await this.acknowledgePolicy.evaluate(document);
    document.isAcknowledged = true;
    document.markModified('isAcknowledged');
    if (result.canAcknowledge) {
      document.state = ProductOrderStateEnum.Acknowledged;
      document.markModified('state');
    }
    return result;
  }

  private applyStateToItem(item: ProductOrderItem_Create): ProductOrderItem {
    return {
      ...item,
      state: ProductOrderItemStateEnum.Draft,
      productOrderItem: item.productOrderItem?.map((nested) =>
        this.applyStateToItem(nested),
      ),
    };
  }

  private mapCartItemsToProductOrderItems(
    cartItem: CartItem[],
  ): ProductOrderItem[] {
    return cartItem.map((item) => {
      const productOrderItem: ProductOrderItem = {
        id: item.id,
        quantity: item.quantity,
        action: item.action,
        product: item.product,
        productOffering: item.productOffering,
        state: ProductOrderItemStateEnum.Draft,
        productOrderItemRelationship: item.cartItemRelationship,
      };
      if (item.cartItem) {
        productOrderItem.productOrderItem =
          this.mapCartItemsToProductOrderItems(item.cartItem);
      }
      return productOrderItem;
    });
  }
}
