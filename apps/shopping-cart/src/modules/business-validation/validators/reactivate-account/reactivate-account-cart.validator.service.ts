import { BadRequestException, Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import {
  BillingAccountClient,
  ProductInventoryClient,
  ProductOfferingClient,
} from '@commerce/connectX-gateway';
import { BillingAccount, PartyAccountStateEnum } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import {
  handleValidationError,
  IRequestPayloadValidator,
} from '@commerce/validators';

import { BILLING_ACCOUNT_ID_CHAR, VALID_PI_STATUSES } from './constants';
import { getRelatedProductIdsOrResolveFromBillingAccount } from './get-related-product-ids-or-from-ba.helper';
import { getCharacteristicStringValue } from './get-related-product-ids.helper';
import { isDeliveryOrActionType } from './pi-type.helper';
import { isReactivateAccountActionOffer } from './reactivate-account-action-offer.helper';
import { CartItem, ShoppingCart } from '../../../../shopping-cart/db';

@Injectable()
export class ReactivateAccountCartValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly productOfferingClient: ProductOfferingClient,
    private readonly billingAccountClient: BillingAccountClient,
    private readonly productInventoryClient: ProductInventoryClient,
  ) {
    this.logger = createLogger(ReactivateAccountCartValidatorService.name);
  }

  async validate(
    requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem?.length) return;

    const authContext = requestContext.getAuthContext();
    const isReactivateOfferPerItem = await Promise.all(
      requestPayload.cartItem.map(async (item) => {
        const offeringRef =
          item.productOffering || item.product?.productOffering;
        if (!offeringRef) return false;
        return isReactivateAccountActionOffer(
          this.productOfferingClient,
          authContext,
          offeringRef,
        );
      }),
    );
    const hasReactivateOffer = isReactivateOfferPerItem.some(Boolean);
    if (!hasReactivateOffer) return;

    if (requestPayload.cartItem.length !== 1) {
      throw new BadRequestException(
        'A Reactivate Account offer must be the only item in the cart.',
      );
    }

    const item = requestPayload.cartItem[0];

    const billingAccountId = getCharacteristicStringValue(
      item,
      BILLING_ACCOUNT_ID_CHAR,
    );
    if (!billingAccountId?.trim()) {
      throw new BadRequestException(
        `Reactivate Account offer requires product characteristic '${BILLING_ACCOUNT_ID_CHAR}' with a non-empty value.`,
      );
    }

    let billingAccount: BillingAccount | undefined = undefined;
    try {
      billingAccount = await this.billingAccountClient.getBillingAccountById(
        authContext,
        billingAccountId,
      );
    } catch (error) {
      handleValidationError(error, 'billing-account', billingAccountId);
    }

    //TODO: check what states are valid for reactivation
    if (
      billingAccount?.state !== PartyAccountStateEnum.Suspended &&
      billingAccount?.state !== PartyAccountStateEnum.Closed
    ) {
      throw new BadRequestException(
        `Billing account ${billingAccountId} must be in suspended state to be reactivated.`,
      );
    }

    const relatedProductIds = await getRelatedProductIdsOrResolveFromBillingAccount(
      item,
      authContext,
      this.productInventoryClient,
    );
    if (relatedProductIds.length > 0) {
      await this.validateRelatedProducts(
        authContext,
        relatedProductIds,
        billingAccountId,
      );
    }
  }

  private async validateRelatedProducts(
    authContext: BaseAuthContext,
    productInventoryIds: string[],
    billingAccountId: string,
  ): Promise<void> {
    const uniqueIds = [...new Set(productInventoryIds)];

    await Promise.all(
      uniqueIds.map((productInventoryId) =>
        this.validateRelatedProduct(
          authContext,
          productInventoryId,
          billingAccountId,
        ),
      ),
    );
  }

  private async validateRelatedProduct(
    authContext: BaseAuthContext,
    productInventoryId: string,
    billingAccountId: string,
  ): Promise<void> {
    try {
      const productInventory = await this.productInventoryClient.getProductById(
        authContext,
        productInventoryId,
      );
      const piBillingAccountId = productInventory.billingAccount?.id;
      if (piBillingAccountId !== billingAccountId) {
        throw new BadRequestException(
          `Product ${productInventoryId} does not belong to billing account ${billingAccountId}.`,
        );
      }

      //TODO: check what states are valid for reactivation
      if (!VALID_PI_STATUSES.includes(productInventory.status)) {
        throw new BadRequestException(
          `Product ${productInventoryId} must be in suspended state.`,
        );
      }

      if (isDeliveryOrActionType(productInventory)) {
        throw new BadRequestException(
          `Product ${productInventoryId} must not be of delivery or action type.`,
        );
      }
    } catch (error) {
      handleValidationError(error, 'productInventory', productInventoryId);
    }
  }

}
