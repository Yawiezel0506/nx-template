import { PerformanceUtil, requireEnvVariable } from '@commerce/tools';

import { MetricsClientService } from '../services/metrics-client.service';
import { MetricTarget, MetricResourceType, HttpMethod } from '../types';
import { extractTenantId } from '../utils/tenant-id-extractor.util';

interface RecordMetricContext {
  metricsClient: MetricsClientService;
}

/**
 * Decorator to automatically measure and record metrics for ConnectX Gateway calls
 *
 * @param target - The target service (from MetricTarget enum)
 * @param resource - The resource route template (from MetricResource enum)
 * @param method - The HTTP method (GET, POST, PUT, PATCH)
 *
 * @example
 * ```typescript
 * @RecordMetric(
 *   MetricTarget.PRODUCT_CATALOG,
 *   ProductCatalogResources.CHANNEL_ID,
 *   HttpMethod.GET
 * )
 * async getChannelById(authContext: BaseAuthContext, channelId: string) {
 *   // method implementation
 * }
 * ```
 */
export function RecordMetric<
  T extends MetricTarget,
  R extends MetricResourceType<T>,
>(target: T, resource: R, method: HttpMethod) {
  return function (
    _targetClass: unknown,
    propertyKey: string,
    descriptor: PropertyDescriptor,
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = async function (
      this: RecordMetricContext,
      ...args: unknown[]
    ) {
      // Extract tenantId from parameters
      const extractedTenantId = extractTenantId(args);

      // Validate services, tenantId, and app name
      const { metricsClient, appName, tenantId } = validateRecordMetricContext(
        this,
        extractedTenantId,
        propertyKey,
      );

      // Measure execution time
      const startTime = PerformanceUtil.mark();

      try {
        // Execute original method
        const result = await originalMethod.apply(this, args);

        // Calculate duration
        const durationMs = PerformanceUtil.msFrom(startTime);

        // Record metric
        metricsClient.recordMetric({
          tenantId,
          app: appName,
          target,
          resource: resource as string,
          method,
          durationMs,
          success: true,
        });

        return result;
      } catch (error) {
        // Still record metric even on error
        const durationMs = PerformanceUtil.msFrom(startTime);
        metricsClient.recordMetric({
          tenantId,
          app: appName,
          target,
          resource: resource as string,
          method,
          durationMs,
          success: false,
        });

        throw error;
      }
    };

    return descriptor;
  };
}

const validateRecordMetricContext = (
  context: RecordMetricContext,
  tenantId: string | undefined,
  methodName: string,
): {
  metricsClient: MetricsClientService;
  appName: string;
  tenantId: string;
} => {
  if (!tenantId) {
    throw new Error(
      `RecordMetric decorator: Could not extract tenantId from parameters. Method: ${methodName}`,
    );
  }

  if (!context.metricsClient) {
    throw new Error(
      `RecordMetric decorator: MetricsClientService not found. Ensure MetricsModule is imported and MetricsClientService is injected. Method: ${methodName}`,
    );
  }

  const appName = requireEnvVariable('APP_NAME');

  return {
    metricsClient: context.metricsClient,
    appName,
    tenantId,
  };
};
