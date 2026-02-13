import { Injectable } from '@nestjs/common';

import type { ProductOrder } from '../../../../db';
import type { RuleResult } from '../types';
import type { IAcknowledgeRule } from './acknowledge-rule.interface';

@Injectable()
export class UpfrontPaymentReceivedRule implements IAcknowledgeRule {
  async check(po: ProductOrder): Promise<RuleResult> {
    const hasUpfrontTotalPrice =
      po.orderTotalPrice &&
      po.orderTotalPrice.some((item) => item['@type'] === 'UpfrontTotalPrice');
    if (!hasUpfrontTotalPrice) {
      return { passed: true };
    }
    const paymentDone = Array.isArray(po.payment) && po.payment.length > 0;
    if (paymentDone) {
      return { passed: true };
    }
    return {
      passed: false,
      failureReason: 'Upfront payment not received',
    };
  }
}
