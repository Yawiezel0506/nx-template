import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { DateTime } from 'luxon';

import {
  EnrichedProductOfferingWithPrices,
  ProductOfferingPrice,
  ProductRefOrValue,
} from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { ConstraintEvaluation } from './constraint-evaluation.interface';
import { ConstraintType, ParsedConstraint } from './parsed-constraint';
import { PricingEvaluationContext } from '../evaluation-context';

@Injectable()
export class EarlyTerminationFeeConstraintEvaluation implements ConstraintEvaluation {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(EarlyTerminationFeeConstraintEvaluation.name);
  }
  isEarlyTerminationConstraint(constraint: ParsedConstraint): boolean {
    return constraint['@type'] == ConstraintType.EARLY_TERMINATION_CONSTRAINT;
  }

  isEarlyTermination(
    constraint: ParsedConstraint,
    productToBeTerminated: ProductRefOrValue,
  ): boolean {
    if (!productToBeTerminated?.startDate) {
      this.logger.warn('Product start date is missing', {
        productToBeTerminatedId: productToBeTerminated.id,
        constraintId: constraint.id,
      });
      throw new InternalServerErrorException(
        `Cannot determine early termination without product activation date, product ${productToBeTerminated.id} is missing start date`,
      );
    }

    const value = constraint?.payload?.value;
    const commitmentTermDuration = value?.duration;

    if (!commitmentTermDuration?.units || !commitmentTermDuration?.amount) {
      this.logger.warn('Invalid commitment term duration', {
        productToBeTerminatedId: productToBeTerminated.id,
        constraintId: constraint.id,
      });
      return false;
    }

    const productActivationDate = DateTime.fromISO(
      productToBeTerminated.startDate,
      {
        zone: 'UTC',
      },
    );
    const lastCommitmentDate = productActivationDate.plus({
      [commitmentTermDuration.units]: commitmentTermDuration.amount,
    });
    //TODO: consider future terminations by looking at terminationDate if present in the product or scheduleChange of at cycle in the product characteristic
    const currentDate = DateTime.now().setZone('UTC');

    const isEarlyTermination = currentDate < lastCommitmentDate;

    this.logger.info('Early termination check', {
      productId: productToBeTerminated.id,
      productActivationDate: productActivationDate.toISO(),
      lastCommitmentDate: lastCommitmentDate.toISO(),
      currentDate: currentDate.toISO(),
      isEarlyTermination,
    });

    return isEarlyTermination;
  }

  async evaluate(
    price: ProductOfferingPrice | EnrichedProductOfferingWithPrices,
    constraints: ParsedConstraint[],
    context: PricingEvaluationContext,
  ): Promise<boolean> {
    const result = constraints.every((constraint) =>
      this.isEarlyTermination(constraint, context?.product),
    );

    this.logger.debug('Early termination constraints evaluation result', {
      priceId: price.id,
      satisfied: result,
    });

    return result;
  }
}
