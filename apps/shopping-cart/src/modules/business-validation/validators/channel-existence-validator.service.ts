import { Injectable } from '@nestjs/common';

import { ChannelsClient } from '@commerce/connectX-gateway';
import { CXReqContext } from '@commerce/request';
import {
  IRequestContextValidator,
  handleValidationError,
} from '@commerce/validators';

/**
 * Channel Existence Validator - validates that the channel exists
 * Only requires request context, no request payload needed
 * Implements IRequestContextValidator since it validates based on request context only
 */
@Injectable()
export class ChannelExistenceValidatorService implements IRequestContextValidator {
  constructor(private readonly channelsClient: ChannelsClient) {}

  async validate(requestContext: CXReqContext): Promise<void> {
    const channelId = requestContext.requireChannelId();

    try {
      await this.channelsClient.getChannelById(
        requestContext.getAuthContext(),
        channelId,
      );
    } catch (error) {
      handleValidationError(error, 'channel', channelId);
    }
  }
}
