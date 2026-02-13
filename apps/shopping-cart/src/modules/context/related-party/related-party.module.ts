import { Module } from '@nestjs/common';

import { CustomerManagementModule } from '@commerce/connectX-gateway';

import { RelatedPartyContextService } from '../../../modules/context/related-party/related-party-context.service';

@Module({
  providers: [RelatedPartyContextService],
  imports: [CustomerManagementModule],
  exports: [RelatedPartyContextService],
})
export class RelatedPartyContextModule {}
