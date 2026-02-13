import type { ProductOrder } from '../../../../db';
import type { RuleResult } from '../types';

export interface IAcknowledgeRule {
  check(po: ProductOrder): Promise<RuleResult>;
}
