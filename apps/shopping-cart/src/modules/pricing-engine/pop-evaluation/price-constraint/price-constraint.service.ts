import { Injectable, InternalServerErrorException } from '@nestjs/common';

import {
  Constraint,
  EnrichedProductOfferingWithPrices,
  ProductOfferingPrice,
} from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { PricingEvaluationContext } from '../evaluation-context';
import { EarlyTerminationFeeConstraintEvaluation } from './early-termination-fee-constraint';
import { GenericConstraintEvaluation } from './generic-constraint';
import { ParsedConstraint } from './parsed-constraint';

@Injectable()
export class PriceConstraintService {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly genericConstraintEvaluation: GenericConstraintEvaluation,
    private readonly earlyTerminationConstraintEvaluation: EarlyTerminationFeeConstraintEvaluation,
  ) {
    this.logger = createLogger(PriceConstraintService.name);
  }

  async isConstraintFulfilled(
    price: ProductOfferingPrice | EnrichedProductOfferingWithPrices,
    constraints: Constraint[],
    context: PricingEvaluationContext,
  ): Promise<boolean> {
    const parsedConstraints: ParsedConstraint[] = [];
    (constraints || []).forEach((constraint) => {
      const parsedConstraint = this.parseConstraint(
        constraint,
      ) as ParsedConstraint;
      // no payload means no constraint to evaluate // skip
      if (parsedConstraint?.payload) parsedConstraints.push(parsedConstraint);
    });

    if (parsedConstraints.length === 0) {
      return true; // No constraints to evaluate, consider fulfilled
    }

    this.logger.debug('Evaluating constraints for price', {
      priceId: price.id,
      constraintCount: constraints?.length || 0,
    });
    const { earlyTerminationConstraints, genericConstraints } =
      this.classifyConstraints(parsedConstraints);

    const genericConstraintsSatisfied =
      genericConstraints.length > 0
        ? await this.genericConstraintEvaluation.evaluate(
            price,
            genericConstraints,
            context,
          )
        : true;

    const earlyTerminationConstraintSatisfied =
      earlyTerminationConstraints.length > 0
        ? await this.earlyTerminationConstraintEvaluation.evaluate(
            price,
            earlyTerminationConstraints,
            context,
          )
        : true;

    const fulfilled =
      genericConstraintsSatisfied && earlyTerminationConstraintSatisfied;

    this.logger.debug('Constraint evaluation completed', {
      priceId: price.id,
      genericConstraintsSatisfied,
      earlyTerminationConstraintSatisfied,
      fulfilled,
    });

    return fulfilled;
  }

  parseConstraint(
    constraint: Constraint,
  ): Constraint | ParsedConstraint | undefined {
    if (!constraint?.payload) return constraint;

    const constraintId = constraint['name'] ?? constraint.id ?? 'unknown';

    try {
      const payloadString =
        typeof constraint.payload === 'string'
          ? constraint.payload.replace(/\\/g, '')
          : JSON.stringify(constraint.payload);

      const parsedPayload = JSON.parse(payloadString);

      return { ...constraint, payload: { ...parsedPayload } };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      this.logger.error('Failed to parse constraint payload', {
        constraintId,
        error: errorMessage,
      });
      throw new InternalServerErrorException(
        `Failed to parse constraint ${constraintId}: ${errorMessage}`,
      );
    }
  }

  classifyConstraints(parsedConstraints: ParsedConstraint[]): {
    earlyTerminationConstraints: ParsedConstraint[];
    genericConstraints: ParsedConstraint[];
  } {
    const earlyTerminationConstraints: ParsedConstraint[] = [];
    const genericConstraints: ParsedConstraint[] = [];

    (parsedConstraints || []).forEach((constraint) => {
      if (
        this.earlyTerminationConstraintEvaluation.isEarlyTerminationConstraint(
          constraint,
        )
      ) {
        earlyTerminationConstraints.push(constraint);
      } else {
        genericConstraints.push(constraint);
      }
    });

    return {
      earlyTerminationConstraints,
      genericConstraints,
    };
  }
}
