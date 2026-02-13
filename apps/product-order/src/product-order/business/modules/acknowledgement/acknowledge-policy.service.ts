import { Injectable, Inject } from '@nestjs/common';

import { CommerceLogger, createLogger } from '@commerce/logger';

import {
  ACKNOWLEDGE_RULES,
  type AcknowledgePolicyResult,
  type RuleResult,
} from './types';

import type { IAcknowledgeRule } from './rules/acknowledge-rule.interface';
import type { ProductOrder } from '../../../db';


@Injectable()
export class AcknowledgePolicy {
  private readonly logger: CommerceLogger;

  constructor(
    @Inject(ACKNOWLEDGE_RULES)
    private readonly rules: IAcknowledgeRule[],
  ) {
    this.logger = createLogger(AcknowledgePolicy.name);
  }

  async evaluate(po: ProductOrder): Promise<AcknowledgePolicyResult> {
    const results = await Promise.all(this.rules.map((rule) => rule.check(po)));
    const failedRules: RuleResult[] = results.filter((r) => !r.passed);
    if (failedRules.length > 0) {
      this.logger.info('Acknowledge policy failed rules', {
        failedRules: failedRules.map((r) => r.failureReason),
      });
    }
    return {
      canAcknowledge: failedRules.length === 0,
      failedRules,
    };
  }
}
