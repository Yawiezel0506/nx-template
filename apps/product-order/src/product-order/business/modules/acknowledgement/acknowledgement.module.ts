import { Module } from '@nestjs/common';

import { AcknowledgePolicy } from './acknowledge-policy.service';
import { UpfrontPaymentReceivedRule } from './rules/upfront-payment-received.rule';
import { ACKNOWLEDGE_RULES } from './types';

import type { IAcknowledgeRule } from './rules/acknowledge-rule.interface';

@Module({
  providers: [
    UpfrontPaymentReceivedRule,
    {
      provide: ACKNOWLEDGE_RULES,
      useFactory: (upfront: UpfrontPaymentReceivedRule): IAcknowledgeRule[] => [
        upfront,
      ],
      inject: [UpfrontPaymentReceivedRule],
    },
    AcknowledgePolicy,
  ],
  exports: [AcknowledgePolicy],
})
export class AcknowledgmentModule {}
