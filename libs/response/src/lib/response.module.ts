import { Module } from '@nestjs/common';

import { ResponseEnrichmentInterceptor } from './response-enrichment.interceptor';

/**
 * Module that provides ResponseEnrichmentInterceptor for enriching TMF responses.
 * Handles version headers and href generation.
 */
@Module({
  providers: [ResponseEnrichmentInterceptor],
  exports: [ResponseEnrichmentInterceptor],
})
export class ResponseEnrichmentModule {}
