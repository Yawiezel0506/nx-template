import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { RolesGuard } from '@commerce/auth';
import { JoiValidationPipe } from '@commerce/joi';
import { createLogger, CommerceLogger } from '@commerce/logger';
import { CXReqContext, CXReqContextParam } from '@commerce/request';

import { EventResponseDto } from './dto/event-response.dto';
import { MetricsAggregationQueryDto } from './dto/metrics-aggregation.dto';
import { OpenTelemetryMetricsResponseDto } from './dto/otel-metrics-response.dto';
import { metricsAggregationQuerySchema } from './schemas/metrics-aggregation-query.schema';
import { DynamoDBService } from './services/dynamodb.service';
import { MetricsAggregationService } from './services/metrics-aggregation.service';
import { OtelTransformationService } from './services/otel-transformation.service';
import { convertEventTimeToIso } from './utils/date-time.util';

@ApiTags('Central')
@Controller('commerce/central')
@UseGuards(RolesGuard)
export class CentralController {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly dynamoDBService: DynamoDBService,
    private readonly metricsAggregationService: MetricsAggregationService,
    private readonly otelTransformationService: OtelTransformationService,
  ) {
    this.logger = createLogger(CentralController.name);
  }

  @Get()
  @ApiOperation({ summary: 'Get latest 10 events for a tenant' })
  @ApiResponse({
    status: 200,
    description: 'List of latest events',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          eventId: { type: 'string' },
          eventTime: { type: 'string', format: 'date-time' },
          entityType: { type: 'string' },
          entityId: { type: 'string' },
          entityName: { type: 'string' },
          actionCode: { type: 'string' },
          actionMetadata: { type: 'object' },
          actionDescription: { type: 'string' },
          channelId: { type: 'string' },
          channelName: { type: 'string' },
          tokenType: { type: 'string' },
          principalId: { type: 'string' },
          principalName: { type: 'string' },
          bsnsUnit: { type: 'string' },
          tenantId: { type: 'string' },
          eventSource: { type: 'string' },
          producer: { type: 'string' },
          domain: { type: 'string' },
          relatedParty: { type: 'array' },
          relatedEntities: { type: 'array' },
        },
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Missing tenantId in request context',
  })
  async getLatestEvents(
    @CXReqContextParam() cxReqContext: CXReqContext,
  ): Promise<EventResponseDto[]> {
    const tenantId = cxReqContext.getTenantId();

    this.logger.info('Retrieving latest events', { tenantId });

    const events = await this.dynamoDBService.getLatestEventsByTenant(tenantId);

    const mappedEvents: EventResponseDto[] = events.map((event) => ({
      eventId: event.eventId,
      eventTime: convertEventTimeToIso(event.eventTime),
      entityType: event.entityType,
      entityId: event.entityId,
      entityName: event.entityName,
      actionCode: event.actionCode,
      actionMetadata: event.actionMetadata,
      actionDescription: event.actionDescription,
      channelId: event.channelId,
      channelName: event.channelName,
      tokenType: event.tokenType,
      principalId: event.principalId,
      principalName: event.principalName ?? '<missing>',
      bsnsUnit: event.bsnsUnit,
      tenantId: event.tenantId,
      eventSource: event.eventSource,
      producer: event.producer,
      domain: event.domain,
      relatedParty: event.relatedParty,
      relatedEntities: event.relatedEntities,
    }));

    this.logger.info('Events retrieved successfully', {
      tenantId,
      eventCount: mappedEvents.length,
    });

    return mappedEvents;
  }

  @Get('metrics/aggregated')
  @ApiOperation({
    summary: 'Get aggregated metrics',
    description:
      'Retrieve aggregated metrics for a tenant across a time window in OpenTelemetry format. Returns a single object with schemaVersion, timeWindow, and an array of metrics (one per unique tenant/app/target/resource/method combination).',
  })
  @ApiResponse({
    status: 200,
    description: 'Aggregated metrics retrieved successfully',
    type: OpenTelemetryMetricsResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid query parameters',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - missing or invalid authentication',
  })
  @ApiResponse({
    status: 503,
    description: 'Service unavailable - Redis connection error',
  })
  async getAggregatedMetrics(
    @CXReqContextParam() cxReqContext: CXReqContext,
    @Query(new JoiValidationPipe(metricsAggregationQuerySchema))
    query: MetricsAggregationQueryDto,
  ): Promise<OpenTelemetryMetricsResponseDto> {
    const tenantId = cxReqContext.getTenantId();

    // Calculate time window: from (now - minutes) to now, rounded down to nearest minute
    const now = Date.now();
    const nowRounded = Math.floor(now / 60000) * 60000; // Round down to nearest minute
    const from = nowRounded - query.minutes * 60000; // Subtract minutes in milliseconds
    const to = nowRounded;

    this.logger.info('Retrieving aggregated metrics', {
      tenantId,
      app: query.app,
      target: query.target,
      resource: query.resource,
      method: query.method,
      minutes: query.minutes,
      from,
      to,
    });

    const results = await this.metricsAggregationService.aggregateMetrics(
      tenantId,
      {
        tenantId,
        app: query.app,
        target: query.target,
        resource: query.resource,
        method: query.method,
        from,
        to,
      },
    );

    const transformedResult =
      this.otelTransformationService.transformToOtelFormat(results, {
        start: from,
        end: to,
        durationSeconds: Math.floor((to - from) / 1000),
        durationMinutes: query.minutes,
      });

    this.logger.info('Aggregated metrics retrieved successfully', {
      tenantId,
      resultCount: transformedResult.data.length,
    });

    return transformedResult;
  }
}
