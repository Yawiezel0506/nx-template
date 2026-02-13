import { ApiProperty } from '@nestjs/swagger';

export class TimeWindowDto {
  @ApiProperty({
    description:
      'Start time of the time window in ISO 8601 format (exclusive start)',
    example: '2026-01-12T19:14:00Z',
  })
  startTime: string;

  @ApiProperty({
    description:
      'End time of the time window in ISO 8601 format (inclusive end)',
    example: '2026-01-12T19:24:00Z',
  })
  endTime: string;

  @ApiProperty({
    description: 'Duration of the time window in seconds',
    example: 600,
  })
  durationSeconds: number;

  @ApiProperty({
    description: 'Duration of the time window in minutes',
    example: 10,
  })
  durationMinutes: number;
}

export class AttributesDto {
  @ApiProperty({
    description: 'Service name',
    example: 'shopping-cart',
  })
  'service.name': string;

  @ApiProperty({
    description: 'Peer service (target)',
    example: 'product-catalog',
  })
  'peer.service': string;

  @ApiProperty({
    description: 'HTTP route template',
    example: '/channels/{id}',
  })
  'http.route': string;

  @ApiProperty({
    description: 'HTTP request method',
    example: 'GET',
  })
  'http.request.method': string;
}

export class RequestCountsDto {
  @ApiProperty({
    description: 'Total number of requests',
    example: 5,
  })
  total: number;

  @ApiProperty({
    description: 'Number of successful requests',
    example: 5,
  })
  success: number;

  @ApiProperty({
    description: 'Number of failed requests',
    example: 0,
  })
  error: number;
}

export class SummaryDto {
  @ApiProperty({
    description: 'Average duration in seconds',
    example: 0.1118,
  })
  avg: number;

  @ApiProperty({
    description: 'Minimum duration in seconds',
    example: 0.0,
  })
  min: number;

  @ApiProperty({
    description: 'Maximum duration in seconds',
    example: 0.29,
  })
  max: number;

  @ApiProperty({
    description: '50th percentile (median) in seconds',
    example: 0.096,
  })
  p50: number;

  @ApiProperty({
    description: '95th percentile in seconds',
    example: 0.29,
  })
  p95: number;

  @ApiProperty({
    description: '99th percentile in seconds',
    example: 0.29,
  })
  p99: number;
}

export class HttpClientRequestDurationDto {
  @ApiProperty({
    description: 'Unit of measurement',
    example: 's',
  })
  unit: string;

  @ApiProperty({
    description: 'Request counts',
    type: RequestCountsDto,
  })
  requests: RequestCountsDto;

  @ApiProperty({
    description: 'Summary statistics',
    type: SummaryDto,
  })
  summary: SummaryDto;
}

export class MetricDataDto {
  @ApiProperty({
    description: 'HTTP client request duration metrics',
    type: HttpClientRequestDurationDto,
  })
  'http.client.request.duration': HttpClientRequestDurationDto;
}

export class MetricItemDto {
  @ApiProperty({
    description: 'Metric attributes',
    type: AttributesDto,
  })
  attributes: AttributesDto;

  @ApiProperty({
    description: 'Metric data',
    type: MetricDataDto,
  })
  metrics: MetricDataDto;
}

export class OpenTelemetryMetricsResponseDto {
  @ApiProperty({
    description: 'Time window for all metrics',
    type: TimeWindowDto,
  })
  timeWindow: TimeWindowDto;

  @ApiProperty({
    description:
      'Array of metric data points, each with attributes and metrics',
    type: [MetricItemDto],
  })
  data: MetricItemDto[];
}
