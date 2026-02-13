import { Injectable } from '@nestjs/common';

import { POPAlteration } from '@commerce/dtos';
import { PriceAlteration } from '@commerce/entities';
import { IPricingMapper } from '@commerce/pricing-engine';

@Injectable()
export class PopAlterationToCartAlterationMapper implements IPricingMapper<
  POPAlteration,
  PriceAlteration
> {
  mapOne(popAlteration: POPAlteration): PriceAlteration | undefined {
    if (!popAlteration) return;

    const priceAlteration: PriceAlteration = {
      name: popAlteration.name,
      description: popAlteration.description,
      priceType: popAlteration.priceType,
      priority: popAlteration.priority,
      applicationDuration: popAlteration.applicationDuration?.amount,
      recurringChargePeriod:
        popAlteration.recurringChargePeriod ??
        popAlteration.applicationDuration?.units,
      price: {
        percentage: popAlteration.price?.percentage,
        dutyFreeAmount: {
          unit: popAlteration.price?.dutyFreeAmount?.unit,
          value: popAlteration.price?.dutyFreeAmount?.value,
        },
        taxIncludedAmount: {
          unit:
            popAlteration.price?.taxIncludedAmount?.unit ??
            popAlteration.price?.dutyFreeAmount?.unit,
          value:
            popAlteration.price?.taxIncludedAmount?.value ??
            popAlteration.price?.dutyFreeAmount?.value,
        },
      },
    };
    return priceAlteration;
  }

  mapMany(popAlterations: POPAlteration[]): PriceAlteration[] {
    if (!popAlterations || popAlterations.length === 0) return [];
    const priceAlterations: PriceAlteration[] = [];
    for (const popAlteration of popAlterations) {
      const priceAlteration = this.mapOne(popAlteration);
      if (priceAlteration) {
        priceAlterations.push(priceAlteration);
      }
    }
    return priceAlterations;
  }
}
