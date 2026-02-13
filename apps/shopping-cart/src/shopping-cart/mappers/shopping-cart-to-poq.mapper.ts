import { Injectable } from '@nestjs/common';
// import { IPoqMapper, PoqRequestDto } from '@commerce/connectX-gateway';

import type {
  CartItem,
  ProductOfferingQualification_Create,
  ProductOfferingQualificationItem,
} from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';

import { ShoppingCart as ShoppingCartDomain } from '../db';

/**
 * Maps Shopping Cart domain object to Product Offering Qualification (POQ) request format
 */
@Injectable()
export class ShoppingCartToPoqMapper {
  /**
   * Maps a ShoppingCart domain object to POQ request format
   * @param cart - Shopping cart domain object
   * @returns POQ request DTO ready to send to Product Catalog API
   */
  map(
    cart: ShoppingCartDomain,
    cxReqContext: CXReqContext,
  ): ProductOfferingQualification_Create {
    const channelId = cxReqContext.requireChannelId();
    return {
      description: `Qualification request derived from ShoppingCart`,
      instantSyncQualification: true,
      relatedParty: cart.relatedParty,
      productOfferingQualificationItem: cart.cartItem?.map((item) =>
        this.mapCartItem(item),
      ),
      channel: {
        '@referredType': 'Channel',
        href: channelId,
        id: channelId,
        name: channelId,
      },
      '@type': 'ProductOfferingQualification',
    };
    //TODO prepare properly the channel field
  }

  private mapCartItem(cartItem: CartItem): ProductOfferingQualificationItem {
    const {
      id,
      productOffering,
      product,
      quantity,
      action,
      cartItemRelationship,
    } = cartItem;
    const productOfferingQualificationItem: ProductOfferingQualificationItem = {
      id: id!,
      productOffering,
      product,
      quantity,
      action,
      '@type': 'QuantifiedProductOfferingQualificationItem',
    };

    if (cartItemRelationship) {
      // id and relationshipType are required per TMF663 FVO conformance
      productOfferingQualificationItem.qualificationItemRelationship =
        cartItemRelationship.map((relationship) => ({
          id: relationship.id,
          relationshipType: relationship.relationshipType,
        }));
    }

    return productOfferingQualificationItem;
  }
}
