import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { Engine, Rule, RuleProperties } from 'json-rules-engine';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { BaseRulesEngine } from '@commerce/rules-engine';

interface PriceConstraintContext extends Record<string, unknown> {
  price?: { id?: string };
  item?: { id?: string };
  message?: string;
}

@Injectable()
export class ConstraintsRulesEngineService extends BaseRulesEngine {
  private readonly logger: CommerceLogger;

  constructor() {
    super();
    this.logger = createLogger(ConstraintsRulesEngineService.name);
  }
  async runRulesEngine(
    rules: Rule[] | RuleProperties[] | Rule | RuleProperties,
    facts: any,
    context?: PriceConstraintContext,
  ): Promise<boolean> {
    const engine = new Engine(
      Array.isArray(rules) ? rules : [rules as RuleProperties],
    );

    this.registerCustomOperators(engine);

    try {
      const results = await engine.run(facts);

      if (results.failureResults.length > 0) {
        return false;
      } else {
        return true;
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      this.logger.error(
        `Failed while checking conditions of price ${context?.price?.id}`,
        {
          error: errorMessage,
          errorType:
            error instanceof Error ? error.constructor.name : typeof error,
        },
      );
      throw new InternalServerErrorException(
        `Rule engine failed to evaluate the conditions of price ${context?.price?.id}: ${errorMessage}`,
      );
    }
  }
}
