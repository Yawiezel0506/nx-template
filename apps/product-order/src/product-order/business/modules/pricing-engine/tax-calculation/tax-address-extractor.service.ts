import { Injectable } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { BillingAccountClient } from '@commerce/connectX-gateway';
import { BillingAccount, TaxAddress } from '@commerce/dtos';
import { RelatedPlaceRefOrValue } from '@commerce/entities';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { ProductOrder, ProductOrderItem } from '../../../../db';

@Injectable()
export class TaxAddressExtractorService {
  private readonly logger: CommerceLogger;

  constructor(private readonly billingAccountClient: BillingAccountClient) {
    this.logger = createLogger(TaxAddressExtractorService.name);
  }

  /**
   * Extracts address from the order for tax calculation.
   * Priority: 1) Billing account address, 2) Delivery address from product.place
   */
  async extractAddress(
    productOrder: ProductOrder,
    authContext: BaseAuthContext,
  ): Promise<TaxAddress | undefined> {
    // Priority 1: Try billing account address
    const billingAddress = await this.fetchBillingAccountAddress(
      productOrder,
      authContext,
    );

    if (billingAddress) {
      this.logger.debug('Using billing account address for tax calculation', {
        orderId: productOrder.id,
      });
      return billingAddress;
    }

    // Priority 2: Try delivery address from product places
    const deliveryAddress = this.findDeliveryAddress(
      productOrder.productOrderItem || [],
    );

    if (deliveryAddress) {
      this.logger.debug('Using delivery address for tax calculation', {
        orderId: productOrder.id,
      });
      return {
        city: deliveryAddress.city,
        street1: deliveryAddress.streetName,
        stateOrProvince: deliveryAddress.stateOrProvince,
        postCode: deliveryAddress.postcode,
        country: deliveryAddress.country,
      };
    }

    this.logger.warn('No address found for tax calculation', {
      orderId: productOrder.id,
    });

    return undefined;
  }

  /**
   * Fetches billing address from billing account.
   */
  private async fetchBillingAccountAddress(
    productOrder: ProductOrder,
    authContext: BaseAuthContext,
  ): Promise<TaxAddress | null> {
    const billingAccountRef = productOrder.billingAccount;

    if (!billingAccountRef?.id) {
      return null;
    }

    try {
      this.logger.debug('Fetching billing account for address', {
        billingAccountId: billingAccountRef.id,
      });

      const billingAccount =
        await this.billingAccountClient.getBillingAccountById(
          authContext,
          billingAccountRef.id,
        );

      return this.extractAddressFromBillingAccount(billingAccount);
    } catch (error) {
      this.logger.warn('Failed to fetch billing account for address', {
        billingAccountId: billingAccountRef.id,
        error,
      });
      return null;
    }
  }

  /**
   * Extracts address from billing account contact medium.
   * Looks for postal address contact medium with billing contact type.
   */
  private extractAddressFromBillingAccount(
    billingAccount: BillingAccount,
  ): TaxAddress | null {
    const contacts = billingAccount.contact;

    if (!contacts?.length) {
      return null;
    }

    // Find contact with contactMedium
    for (const contact of contacts) {
      if (!contact.contactMedium?.length) {
        continue;
      }

      // Filter address type media
      const addressMedia = contact.contactMedium.filter(
        (medium) => medium.mediumType === 'address',
      );

      if (addressMedia.length === 0) {
        continue;
      }

      // Prefer billing contact type, fallback to first address
      const billingAddressMedium = addressMedia.find(
        (medium) => medium.characteristic?.contactType === 'billing',
      );

      const addressCharacteristic =
        billingAddressMedium?.characteristic ?? addressMedia[0]?.characteristic;

      if (addressCharacteristic) {
        return {
          city: addressCharacteristic.city,
          street1: addressCharacteristic.street1,
          stateOrProvince: addressCharacteristic.stateOrProvince,
          postCode: addressCharacteristic.postCode,
          country: addressCharacteristic.country,
        };
      }
    }

    return null;
  }

  /**
   * Recursively searches for a delivery address in order items.
   */
  private findDeliveryAddress(
    items: ProductOrderItem[],
  ): RelatedPlaceRefOrValue | undefined {
    for (const item of items || []) {
      const places = item.product?.place;
      if (places) {
        const deliveryAddr = places.find(
          (p: RelatedPlaceRefOrValue) => p.role === 'deliveryAddress',
        );
        if (deliveryAddr) {
          return deliveryAddr;
        }
      }

      // Check nested items
      if (item.productOrderItem) {
        const nestedAddr = this.findDeliveryAddress(item.productOrderItem);
        if (nestedAddr) {
          return nestedAddr;
        }
      }
    }

    return;
  }
}
