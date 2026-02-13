import { BadRequestException, Injectable } from '@nestjs/common';

import { ITEM_ACTION } from '@commerce/dtos';
import { Price } from '@commerce/entities';
import { CXReqContext } from '@commerce/request';
import { isDefined } from '@commerce/tools';
import { IRequestPayloadValidator } from '@commerce/validators';

import {
  CartItem,
  CartPrice,
  CartTerm,
  ShoppingCart,
} from '../../../shopping-cart/db';

/**
 * TMF663 Compliance Validator
 * Validates conditional requirements from TMF663 Conformance Profile
 */
@Injectable()
export class Tmf663ComplianceValidatorService implements IRequestPayloadValidator<ShoppingCart> {
  async validate(
    _requestContext: CXReqContext,
    requestPayload: ShoppingCart,
  ): Promise<void> {
    if (!requestPayload.cartItem?.length) {
      return;
    }

    // Validate all cart items recursively
    this.validateCartItems(requestPayload.cartItem);

    // Validate cartTotalPrice
    if (requestPayload.cartTotalPrice?.length) {
      requestPayload.cartTotalPrice.forEach((price) => {
        this.validateCartPrice(price, false);
      });
    }
  }

  /**
   * Recursively validate cart items
   * TMF663 Rule: id and action are mandatory when CartItem exists
   * TMF663 Rule: productOffering is required when action = add
   * TMF663 Rule: product is required when productOffering not provided
   */
  private validateCartItems(items: CartItem[]): void {
    items.forEach((item, index) => {
      if (!isDefined(item.id)) {
        throw new BadRequestException(
          `cartItem[${index}].id is mandatory when CartItem exists`,
        );
      }
      if (!isDefined(item.action)) {
        throw new BadRequestException(
          `cartItem[${index}].action is mandatory when CartItem exists`,
        );
      }

      // Rule : productOffering is required when action = add
      if (item.action === ITEM_ACTION.ADD) {
        if (!isDefined(item.productOffering)) {
          throw new BadRequestException(
            `cartItem[${index}].productOffering is required when action is 'add'`,
          );
        }
      }

      // Rule 0b: product is required when productOffering not provided
      if (!isDefined(item.productOffering) && !isDefined(item.product)) {
        throw new BadRequestException(
          `cartItem[${index}] must have either productOffering or product`,
        );
      }

      // Validate itemTerm
      if (item.itemTerm?.length) {
        this.validateCartTerms(item.itemTerm);
      }

      // Validate itemPrice
      if (item.itemPrice?.length) {
        item.itemPrice.forEach((price) => {
          this.validateCartPrice(price, false);
        });
      }

      // Validate itemTotalPrice
      if (item.itemTotalPrice?.length) {
        item.itemTotalPrice.forEach((price) => {
          this.validateCartPrice(price, false);
        });
      }

      // Recursively validate nested cartItem
      if (item.cartItem?.length) {
        this.validateCartItems(item.cartItem);
      }
    });
  }

  /**
   * TMF663 Rule 1: itemTerm must have either name or duration (or both)
   * If duration is provided, it must have both amount and units
   */
  private validateCartTerms(terms: CartTerm[]): void {
    terms.forEach((term, index) => {
      const hasName = isDefined(term.name);
      const hasDuration = isDefined(term.duration);

      if (!hasName && !hasDuration) {
        throw new BadRequestException(
          `itemTerm[${index}] must have either 'name' or 'duration' (or both)`,
        );
      }

      if (hasDuration) {
        const duration = term.duration;
        if (!duration) {
          return;
        }

        if (!isDefined(duration.amount)) {
          throw new BadRequestException(
            `itemTerm[${index}].duration must have 'amount'`,
          );
        }

        if (!isDefined(duration.units)) {
          throw new BadRequestException(
            `itemTerm[${index}].duration must have 'units'`,
          );
        }
      }
    });
  }

  /**
   * TMF663 Rule 2: recurringChargePeriod is mandatory if priceType is recurring
   * TMF663 Rule 3: price.dutyFreeAmount or taxIncludedAmount must be provided
   * (unless in priceAlteration with percentage)
   * TMF663 Rule 4: price or productOfferingPrice must be provided when CartPrice exists
   */
  private validateCartPrice(
    cartPrice: CartPrice,
    isInPriceAlteration: boolean,
  ): void {
    // Rule 4: price or productOfferingPrice must be provided
    if (
      !isDefined(cartPrice.price) &&
      !isDefined(cartPrice.productOfferingPrice)
    ) {
      throw new BadRequestException(
        'CartPrice must have either price or productOfferingPrice',
      );
    }

    // Rule 2: recurringChargePeriod required if priceType is recurring
    if (cartPrice.priceType?.toLowerCase() === 'recurring') {
      if (!isDefined(cartPrice.recurringChargePeriod)) {
        throw new BadRequestException(
          'recurringChargePeriod is required when priceType is "recurring"',
        );
      }
    }

    // Rule 3: Validate price amounts
    if (isDefined(cartPrice.price)) {
      this.validatePriceAmounts(cartPrice.price, isInPriceAlteration);
    }

    // Validate priceAlteration prices recursively
    if (cartPrice.priceAlteration?.length) {
      cartPrice.priceAlteration.forEach((alteration) => {
        // Rule 2: recurringChargePeriod required if priceType is recurring in alteration
        if (alteration.priceType?.toLowerCase() === 'recurring') {
          if (!isDefined(alteration.recurringChargePeriod)) {
            throw new BadRequestException(
              'recurringChargePeriod is required when priceType is "recurring" in priceAlteration',
            );
          }
        }

        // Rule 3: Validate price amounts in alteration (with isInPriceAlteration = true)
        if (isDefined(alteration.price)) {
          this.validatePriceAmounts(alteration.price, true);
        }
      });
    }
  }

  /**
   * TMF663 Rule 3: dutyFreeAmount or taxIncludedAmount must be provided
   * Exception: If price is used in priceAlteration, both can be null if percentage is provided
   */
  private validatePriceAmounts(
    price: Price,
    isInPriceAlteration: boolean,
  ): void {
    const hasDutyFreeAmount = isDefined(price.dutyFreeAmount);
    const hasTaxIncludedAmount = isDefined(price.taxIncludedAmount);
    const hasPercentage = isDefined(price.percentage);

    if (isInPriceAlteration) {
      // Exception: In priceAlteration, both can be null if percentage is provided
      if (!hasDutyFreeAmount && !hasTaxIncludedAmount && !hasPercentage) {
        throw new BadRequestException(
          'price in priceAlteration must have either dutyFreeAmount, taxIncludedAmount, or percentage',
        );
      }
    } else {
      // Normal price: at least one of dutyFreeAmount or taxIncludedAmount must be provided
      if (!hasDutyFreeAmount && !hasTaxIncludedAmount) {
        throw new BadRequestException(
          'price must have either dutyFreeAmount or taxIncludedAmount',
        );
      }
    }
  }
}
