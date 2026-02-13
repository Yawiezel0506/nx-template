import { Injectable, InternalServerErrorException } from '@nestjs/common';

import * as jp from 'jsonpath';

import {
  EnrichedProductOfferingWithPrices,
  ProductOfferingPrice,
} from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { ConstraintEvaluation } from './constraint-evaluation.interface';
import { ParsedConstraint, ParsedConstraintPayload } from './parsed-constraint';
import { ConstraintsRulesEngineService } from './rules-engine.service';
import { PricingEvaluationContext } from '../evaluation-context';

@Injectable()
export class GenericConstraintEvaluation implements ConstraintEvaluation {
  private readonly logger: CommerceLogger;

  constructor(private readonly rulesEngine: ConstraintsRulesEngineService) {
    this.logger = createLogger(GenericConstraintEvaluation.name);
  }

  async evaluate(
    price: ProductOfferingPrice | EnrichedProductOfferingWithPrices,
    constraints: ParsedConstraint[],
    context: PricingEvaluationContext,
  ): Promise<boolean> {
    const { rules } = this.convertConstraintsToEngineRules(
      price,
      constraints,
      context,
    );

    const result = await this.rulesEngine.runRulesEngine(rules, context, {
      price,
    });

    this.logger.debug('Generic constraints evaluation result', {
      priceId: price.id,
      satisfied: result,
    });

    return result;
  }

  convertConstraintsToEngineRules(
    price: ProductOfferingPrice | EnrichedProductOfferingWithPrices,
    constraints: ParsedConstraint[],
    context: PricingEvaluationContext,
  ) {
    const conditions = (constraints || []).map((constraint) =>
      this.buildRuleEngineConditionFromConstraint(price, constraint, context),
    );

    const conditionsGroup = {
      ['all']: conditions,
    };

    return {
      rules: [
        {
          conditions: conditionsGroup,
          event: {
            type: 'satisfied conditions',
            params: {
              message: `conditions satisfied for price ${price.id}`,
            },
          },
        },
      ],
    };
  }

  splitConditionKey(
    price: ProductOfferingPrice | EnrichedProductOfferingWithPrices,
    key: string,
  ): { contextKey: string; keyWithoutContext: string } {
    const firstDotIndex = key.indexOf('.');
    if (firstDotIndex === -1) {
      throw new InternalServerErrorException(
        `Unsupported constraint payload of price ${price.id}: key must contain a dot (.) to extract key context.`,
      );
    }
    const context = key.substring(0, firstDotIndex);

    const keyWithoutContext = key.substring(firstDotIndex + 1);
    return {
      contextKey: context[0].toLowerCase() + context.slice(1),
      keyWithoutContext,
    };
  }

  buildRuleEngineConditionFromConstraint(
    price: ProductOfferingPrice | EnrichedProductOfferingWithPrices,
    constraint: ParsedConstraint,
    context: PricingEvaluationContext,
  ) {
    const { key, operator, value } =
      constraint.payload as ParsedConstraintPayload;
    if (!key || !operator)
      throw new InternalServerErrorException(
        `Failed to evaluate a condition for price ${price.id}: payload must have key and operator.`,
      );
    const { contextKey, keyWithoutContext } = this.splitConditionKey(
      price,
      key,
    );

    if (keyWithoutContext.endsWith('.length()')) {
      (context as any)[key] = jp.query(
        (context as any)[contextKey],
        `$.${keyWithoutContext.split('.length()')[0]}`,
      ).length;

      return {
        fact: key,
        operator: this.rulesEngine.ruleEngineOperator(operator),
        value,
      };
    } else {
      return {
        fact: contextKey,
        path: `$.${keyWithoutContext}`,
        operator: this.rulesEngine.ruleEngineOperator(operator),
        value,
      };
    }
  }
}
