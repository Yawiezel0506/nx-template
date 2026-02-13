import { Module } from '@nestjs/common';

import { RelatedPartyContextModule } from '../../modules/context/related-party/related-party.module';

@Module({
  providers: [],
  imports: [RelatedPartyContextModule],
  exports: [RelatedPartyContextModule],
})
export class ContextModule {}
