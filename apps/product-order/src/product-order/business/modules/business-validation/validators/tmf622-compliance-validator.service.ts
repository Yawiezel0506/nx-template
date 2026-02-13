import { BadRequestException, Injectable } from '@nestjs/common';

import {
  OrderPrice,
  OrderTerm,
  Price,
  ProductOrder,
  ProductOrderItem,
  ProductSpecificationRef,
  RelatedPlaceRefOrValue,
} from '@commerce/dtos';
import { CXReqContext } from '@commerce/request';
import { isDefined } from '@commerce/tools';
import { IRequestPayloadValidator } from '@commerce/validators';

/**
 * TMF622 Compliance Validator
 * Validates conditional requirements from TMF622 Conformance Profile
 */
@Injectable()
export class Tmf622ComplianceValidatorService implements IRequestPayloadValidator<ProductOrder> {
  async validate(
    _requestContext: CXReqContext,
    requestPayload: ProductOrder,
  ): Promise<void> {
    if (!requestPayload.productOrderItem?.length) {
      return;
    }

    // Validate all product order items recursively
    this.validateProductOrderItems(requestPayload.productOrderItem);

    // Validate orderTotalPrice
    if (requestPayload.orderTotalPrice?.length) {
      requestPayload.orderTotalPrice.forEach((price) => {
        this.validateOrderPrice(price, false);
      });
    }
  }

  /**
   * Recursively validate product order items
   */
  private validateProductOrderItems(items: ProductOrderItem[]): void {
    items.forEach((item) => {
      // Validate itemTerm
      if (item.itemTerm?.length) {
        this.validateItemTerms(item.itemTerm);
      }

      // Validate productSpecification
      if (item.product?.productSpecification) {
        this.validateProductSpecification(item.product.productSpecification);
      }

      // Validate product.place (relatedPlace)
      if (item.product?.place?.length) {
        item.product.place.forEach((place) => {
          this.validateRelatedPlace(place);
        });
      }

      // Validate itemPrice
      if (item.itemPrice?.length) {
        item.itemPrice.forEach((price) => {
          this.validateOrderPrice(price, false);
        });
      }

      // Validate itemTotalPrice
      if (item.itemTotalPrice?.length) {
        item.itemTotalPrice.forEach((price) => {
          this.validateOrderPrice(price, false);
        });
      }

      // Recursively validate nested productOrderItem
      if (item.productOrderItem?.length) {
        this.validateProductOrderItems(item.productOrderItem);
      }
    });
  }

  /**
   * TMF622 Rule 1: itemTerm must have either name or duration (or both)
   * If duration is provided, it must have both amount and units
   */
  private validateItemTerms(terms: OrderTerm[]): void {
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
   * TMF622 Rule 2: If productSpecification.targetProductSchema is used,
   * then @baseType or @type must be provided
   */
  private validateProductSpecification(
    productSpec: ProductSpecificationRef,
  ): void {
    if (isDefined(productSpec.targetProductSchema)) {
      const hasBaseType = isDefined(productSpec['@baseType']);
      const hasType = isDefined(productSpec['@type']);

      if (!hasBaseType && !hasType) {
        throw new BadRequestException(
          `productSpecification must have '@baseType' or '@type' when targetProductSchema is used`,
        );
      }
    }
  }

  /**
   * TMF622 Rule 3: relatedPlace validation
   * - If provided, role is mandatory
   * - @referredType is mandatory
   * - If passed by ref (has id), id and @referredType are mandatory
   * - If passed by value (no id, has value fields), @type is mandatory
   */
  private validateRelatedPlace(place: RelatedPlaceRefOrValue): void {
    // Role is always mandatory when place is provided
    if (!isDefined(place.role)) {
      throw new BadRequestException(
        `relatedPlace.role is mandatory when place is provided`,
      );
    }

    // @referredType is always mandatory
    if (!isDefined(place['@referredType'])) {
      throw new BadRequestException(
        `relatedPlace.@referredType is mandatory (place could be geographicAddress, geographicLocation, or geographicSite)`,
      );
    }

    // Check if passed by ref (has id) or by value (has value fields)
    const hasId = isDefined(place.id);
    const hasValueFields =
      isDefined(place.city) ||
      isDefined(place.streetName) ||
      isDefined(place.streetNr) ||
      isDefined(place.postcode) ||
      isDefined(place.stateOrProvince) ||
      isDefined(place.country);

    // If passed by value (no id, has value fields), @type is mandatory
    if (!hasId && hasValueFields) {
      if (!isDefined(place['@type'])) {
        throw new BadRequestException(
          `relatedPlace.@type is mandatory when passed by value`,
        );
      }
    }
  }

  /**
   * TMF622 Rule 4: recurringChargePeriod is mandatory if priceType is recurring
   * TMF622 Rule 5: price.dutyFreeAmount or taxIncludedAmount must be provided
   * (unless in priceAlteration with percentage)
   * TMF622 Rule 6: price or productOfferingPrice must be provided when OrderPrice exists
   */
  private validateOrderPrice(
    orderPrice: OrderPrice,
    isInPriceAlteration: boolean,
  ): void {
    // Rule 6: price or productOfferingPrice must be provided
    if (
      !isDefined(orderPrice.price) &&
      !isDefined(orderPrice.productOfferingPrice)
    ) {
      throw new BadRequestException(
        'OrderPrice must have either price or productOfferingPrice',
      );
    }

    // Rule 4: recurringChargePeriod required if priceType is recurring
    if (orderPrice.priceType?.toLowerCase() === 'recurring') {
      if (!isDefined(orderPrice.recurringChargePeriod)) {
        throw new BadRequestException(
          `recurringChargePeriod is required when priceType is 'recurring'`,
        );
      }
    }

    // Rule 5: Validate price amounts
    if (isDefined(orderPrice.price)) {
      this.validatePriceAmounts(orderPrice.price, isInPriceAlteration);
    }

    // Validate priceAlteration prices recursively
    if (orderPrice.priceAlteration?.length) {
      orderPrice.priceAlteration.forEach((alteration) => {
        // Rule 4: recurringChargePeriod required if priceType is recurring in alteration
        if (alteration.priceType?.toLowerCase() === 'recurring') {
          if (!isDefined(alteration.recurringChargePeriod)) {
            throw new BadRequestException(
              `recurringChargePeriod is required when priceType is 'recurring' in priceAlteration`,
            );
          }
        }

        // Rule 5: Validate price amounts in alteration (with isInPriceAlteration = true)
        if (isDefined(alteration.price)) {
          this.validatePriceAmounts(alteration.price, true);
        }
      });
    }
  }

  /**
   * TMF622 Rule 5: dutyFreeAmount or taxIncludedAmount must be provided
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
          `price in priceAlteration must have either dutyFreeAmount, taxIncludedAmount, or percentage`,
        );
      }
    } else {
      // Normal price: at least one of dutyFreeAmount or taxIncludedAmount must be provided
      if (!hasDutyFreeAmount && !hasTaxIncludedAmount) {
        throw new BadRequestException(
          `price must have either dutyFreeAmount or taxIncludedAmount`,
        );
      }
    }
  }
}
