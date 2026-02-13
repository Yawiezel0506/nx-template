import { Module } from '@nestjs/common';

import { Im2mGenerationModule } from '../im2m-generation';
import { RequestHeadersService } from './request-headers.service';

@Module({
  imports: [Im2mGenerationModule],
  providers: [RequestHeadersService],
  exports: [RequestHeadersService],
})
export class RequestHeadersModule {}
