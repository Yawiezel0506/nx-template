import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class MetricsAggregationQueryDto {
  @ApiPropertyOptional({
    description: 'Application name filter',
    example: 'shopping-cart',
  })
  app?: string;

  @ApiPropertyOptional({
    description: 'Target service filter',
    example: 'product-catalog',
  })
  target?: string;

  @ApiPropertyOptional({
    description: 'Resource route template filter',
    example: '/channels/{id}',
  })
  resource?: string;

  @ApiPropertyOptional({
    description: 'HTTP method filter',
    example: 'GET',
  })
  method?: string;

  @ApiProperty({
    description: 'Number of minutes to look back from current time (1-15)',
    example: 10,
    minimum: 1,
    maximum: 15,
  })
  minutes: number;
}

export class TimeWindowDto {
  @ApiProperty({
    description: 'Start timestamp in milliseconds',
    example: 1234567890000,
  })
  start: number;

  @ApiProperty({
    description: 'End timestamp in milliseconds',
    example: 1234568790000,
  })
  end: number;

  @ApiProperty({
    description: 'Number of minutes in the time window',
    example: 15,
  })
  minutes: number;
}

export class PercentilesDto {
  @ApiPropertyOptional({
    description: '50th percentile (median)',
    example: 38.5,
  })
  p50?: number;

  @ApiPropertyOptional({ description: '75th percentile', example: 62.3 })
  p75?: number;

  @ApiPropertyOptional({ description: '90th percentile', example: 98.7 })
  p90?: number;

  @ApiPropertyOptional({ description: '95th percentile', example: 145.2 })
  p95?: number;

  @ApiPropertyOptional({ description: '99th percentile', example: 234.5 })
  p99?: number;
}

export class MetricsDto {
  @ApiProperty({ description: 'Total number of calls', example: 1250 })
  count: number;

  @ApiProperty({
    description: 'Average duration in milliseconds',
    example: 45.2,
  })
  average: number;

  @ApiProperty({
    description: 'Median duration in milliseconds',
    example: 38.5,
  })
  median: number;

  @ApiProperty({ description: 'Minimum duration in milliseconds', example: 12 })
  min: number;

  @ApiProperty({
    description: 'Maximum duration in milliseconds',
    example: 892,
  })
  max: number;

  @ApiProperty({
    description: 'Percentile values',
    type: PercentilesDto,
  })
  percentiles: PercentilesDto;
}

export class AggregatedMetricsResponseDto {
  @ApiProperty({
    description: 'Application name',
    example: 'shopping-cart',
  })
  app: string;

  @ApiProperty({
    description: 'Target service',
    example: 'product-catalog',
  })
  target: string;

  @ApiProperty({
    description: 'Operation name',
    example: 'getProductOfferingById',
  })
  operation: string;

  @ApiProperty({
    description: 'Time window information',
    type: TimeWindowDto,
  })
  timeWindow: TimeWindowDto;

  @ApiProperty({
    description: 'Aggregated metrics',
    type: MetricsDto,
  })
  metrics: MetricsDto;
}
