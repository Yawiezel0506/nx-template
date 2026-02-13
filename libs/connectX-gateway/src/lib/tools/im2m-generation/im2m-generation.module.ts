import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';

import { Im2mGenerationService } from './im2m-generation.service';

@Module({
  imports: [HttpModule.register({}), CacheModule.register({})],
  providers: [Im2mGenerationService],
  exports: [Im2mGenerationService],
})
export class Im2mGenerationModule {}
