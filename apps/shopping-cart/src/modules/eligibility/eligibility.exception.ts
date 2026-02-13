import { BadRequestException } from '@nestjs/common';

/**
 * Exception thrown when a shopping cart or product order fails POQ eligibility check
 * Results in HTTP 400 response with eligibility failure reasons
 */
export class EligibilityException extends BadRequestException {
  constructor(
    message: string,
    public readonly reasons: Array<{
      code?: string;
      label?: string;
    }>,
  ) {
    super({
      message,
      eligibilityReasons: reasons,
    });
  }
}
