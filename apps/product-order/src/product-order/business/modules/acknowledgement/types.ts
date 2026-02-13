export const ACKNOWLEDGE_RULES = Symbol('ACKNOWLEDGE_RULES');

export interface RuleResult {
  passed: boolean;
  failureReason?: string;
}

export interface AcknowledgePolicyResult {
  canAcknowledge: boolean;
  failedRules: RuleResult[];
}
