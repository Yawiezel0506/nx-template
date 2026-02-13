import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { Engine, Operator, Rule, RuleProperties } from 'json-rules-engine';
import { isEqual } from 'lodash';

import { RulesEngineComparisonOperators } from '../operators/comparison-operators.enum';

@Injectable()
export abstract class BaseRulesEngine {
  ruleEngineOperator = (operator: string) => {
    switch (operator) {
      case '<':
      case 'lt':
        return RulesEngineComparisonOperators.LESS_THAN;

      case '==':
      case 'eq':
      case '=':
        return RulesEngineComparisonOperators.EQUAL;

      case '>':
      case 'gt':
        return RulesEngineComparisonOperators.GREATER_THAN;

      case '<=':
      case 'lte':
        return RulesEngineComparisonOperators.LESS_THAN_INCLUSIVE;

      case '>=':
      case 'gte':
        return RulesEngineComparisonOperators.GREATER_THAN_INCLUSIVE;

      case '!=':
      case 'ne':
        return RulesEngineComparisonOperators.NOT_EQUAL;

      case 'in':
        return RulesEngineComparisonOperators.IN;

      case 'notIn':
        return RulesEngineComparisonOperators.NOT_IN;

      case 'contains':
        return RulesEngineComparisonOperators.CONTAINS;

      case 'doesNotContain':
        return RulesEngineComparisonOperators.DOES_NOT_CONTAIN;

      case 'exists':
        return RulesEngineComparisonOperators.EXISTS;

      case 'doesNotExist':
        return RulesEngineComparisonOperators.DOES_NOT_EXIST;

      default:
        throw new InternalServerErrorException(
          `operator '${operator}' is not supported`,
        );
    }
  };
  protected registerCustomOperators(engine: Engine): void {
    // add more operators that rule engine does not support by default
    const existsOperator = new Operator(
      RulesEngineComparisonOperators.EXISTS,
      (factValue, _jsonValue) => {
        return factValue !== undefined && factValue !== null;
      },
    );
    engine.addOperator(existsOperator);

    const doesNotExistOperator = new Operator(
      RulesEngineComparisonOperators.DOES_NOT_EXIST,
      (factValue, _jsonValue) => {
        return factValue === undefined || factValue === null;
      },
    );
    engine.addOperator(doesNotExistOperator);

    // override the default equal/notEqual operators to handle arrays ( so characteristic values can be checked against arrays using equal operator and not only 'contains')
    const equalOperator = new Operator(
      RulesEngineComparisonOperators.EQUAL,
      (factValue, jsonValue) => {
        if (Array.isArray(factValue)) {
          return factValue.some((item) => isEqual(item, jsonValue));
        }
        if (
          factValue &&
          typeof factValue === 'object' &&
          jsonValue &&
          typeof jsonValue === 'object'
        ) {
          return isEqual(factValue, jsonValue);
        }
        return factValue === jsonValue;
      },
    );
    engine.addOperator(equalOperator);

    const notEqualOperator = new Operator(
      RulesEngineComparisonOperators.NOT_EQUAL,
      (factValue, jsonValue) => {
        if (Array.isArray(factValue)) {
          return !factValue.some((item) => isEqual(item, jsonValue));
        }
        if (
          factValue &&
          typeof factValue === 'object' &&
          jsonValue &&
          typeof jsonValue === 'object'
        ) {
          return !isEqual(factValue, jsonValue);
        }
        return factValue !== jsonValue;
      },
    );
    engine.addOperator(notEqualOperator);
  }

  abstract runRulesEngine(
    rules: Rule[] | RuleProperties[] | Rule | RuleProperties,
    facts: Record<string, unknown>,
    context?: Record<string, unknown>,
  ): Promise<boolean>;
}
