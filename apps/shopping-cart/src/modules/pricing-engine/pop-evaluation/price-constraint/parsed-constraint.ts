import { TimePeriod } from '@commerce/dtos';

export class ParsedConstraintPayload {
  key: string;
  operator: string;
  value: any;
}

export class ParsedConstraint {
  '@baseType'?: string;
  '@schemaLocation'?: string;
  '@type'?: string;
  href: string;
  id: string;
  lastUpdate?: Date;
  lifecycleStatus?: string;
  payload?: ParsedConstraintPayload;
  testUsers?: string[];
  validFor?: TimePeriod;
  version?: number;
}

export enum ConstraintType {
  EARLY_TERMINATION_CONSTRAINT = 'EarlyTerminationConstraint',
  GENERIC_CONSTRAINT = 'Constraint',
}
