export interface AggregationParams {
  tenantId: string; // Required
  app?: string;
  target?: string;
  resource?: string;
  method?: string;
  from: number; // epoch ms
  to: number; // epoch ms
}

export interface AggregatedData {
  count: number;
  totalTimeMs: number;
  minMs: number;
  maxMs: number;
  successCount: number;
  errorCount: number;
  ranges: number[]; // bucket0 through bucket10
}

export interface AggregatedMetrics {
  tenantId: string;
  app: string;
  target: string;
  resource: string;
  method: string;
  timeWindow: {
    start: number; // epoch ms
    end: number; // epoch ms
    durationSeconds: number;
    durationMinutes: number;
  };
  metrics: {
    total: number;
    successCount: number;
    errorCount: number;
    minMs: number;
    maxMs: number;
    avgMs: number; // mean (totalTimeMs / total)
    p50Ms: number;
    p95Ms: number;
    p99Ms: number;
  };
}
