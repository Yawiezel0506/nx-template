export interface MetricEvent {
  tenantId: string; // Required (renamed from tenant)
  app: string; // Required
  target: string; // Required
  resource: string; // Required - normalized route template
  method: string; // Required - HTTP method (GET, POST, PUT, PATCH)
  durationMs: number; // Required
  success: boolean; // Required - explicit success/error
  timestamp: number; // Required - epoch ms
}

export interface RecordMetricParams {
  tenantId: string;
  app: string;
  target: string;
  resource: string; // Required
  method: string; // Required - HTTP method (GET, POST, PUT, PATCH)
  durationMs: number;
  success: boolean; // Required
}
