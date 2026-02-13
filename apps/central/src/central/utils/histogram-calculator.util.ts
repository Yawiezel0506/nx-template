/**
 * Utility functions for calculating percentiles from logarithmic bucket histograms
 *
 * Metrics are stored in Redis with 11 logarithmic buckets (bucket0-bucket10):
 * - Bucket 0: < 1ms
 * - Bucket 1: 1-2ms
 * - Bucket 2: 2-4ms
 * - Bucket 3: 4-8ms
 * - Bucket 4: 8-16ms
 * - Bucket 5: 16-32ms
 * - Bucket 6: 32-64ms
 * - Bucket 7: 64-128ms
 * - Bucket 8: 128-256ms
 * - Bucket 9: 256-512ms
 * - Bucket 10: 512ms-infinity
 */

interface RangeBounds {
  min: number;
  max: number;
}

const getRangeBounds = (rangeIndex: number): RangeBounds => {
  const ranges: RangeBounds[] = [
    { min: 0, max: 1 }, // Bucket 0: < 1ms
    { min: 1, max: 2 }, // Bucket 1: 1-2ms
    { min: 2, max: 4 }, // Bucket 2: 2-4ms
    { min: 4, max: 8 }, // Bucket 3: 4-8ms
    { min: 8, max: 16 }, // Bucket 4: 8-16ms
    { min: 16, max: 32 }, // Bucket 5: 16-32ms
    { min: 32, max: 64 }, // Bucket 6: 32-64ms
    { min: 64, max: 128 }, // Bucket 7: 64-128ms
    { min: 128, max: 256 }, // Bucket 8: 128-256ms
    { min: 256, max: 512 }, // Bucket 9: 256-512ms
    { min: 512, max: Infinity }, // Bucket 10: 512ms-infinity
  ];

  return ranges[rangeIndex];
};

/**
 * Calculate percentile from histogram buckets using linear interpolation
 *
 * @param ranges - Array of 11 counts representing bucket0 through bucket10
 * @param percentile - Percentile value (0-100, e.g., 95 for p95)
 * @returns Calculated percentile value in milliseconds
 */
export const calculatePercentile = (
  ranges: number[],
  percentile: number,
): number => {
  // Calculate total count
  const totalCount = ranges.reduce((sum, count) => sum + count, 0);

  if (totalCount === 0) {
    return 0;
  }

  // Calculate target position (e.g., p95 = 95% of total count)
  const targetPosition = (percentile / 100) * totalCount;

  // Find which range contains the target position
  let cumulativeCount = 0;
  const targetRangeIndex = ranges.findIndex((count) => {
    cumulativeCount += count;
    return cumulativeCount >= targetPosition;
  });

  // If target is beyond all ranges, return max value
  if (targetRangeIndex === -1) {
    return getRangeBounds(10).max;
  }

  // Calculate position within the target range
  const rangeStartCount = cumulativeCount - ranges[targetRangeIndex];
  const positionInRange = targetPosition - rangeStartCount;
  const rangeRatio = positionInRange / ranges[targetRangeIndex];

  // Get range bounds
  const bounds = getRangeBounds(targetRangeIndex);

  // Handle Infinity in last bucket (bucket 10) - use a large upper bound for calculation
  const effectiveMax = bounds.max === Infinity ? bounds.min * 100 : bounds.max;

  // Linear interpolation within the range
  const percentileValue = bounds.min + rangeRatio * (effectiveMax - bounds.min);

  return percentileValue;
};

/**
 * Calculate median (p50) from histogram buckets
 *
 * @param ranges - Array of 11 counts representing bucket0 through bucket10
 * @returns Median value in milliseconds
 */
export const calculateMedian = (ranges: number[]): number => {
  return calculatePercentile(ranges, 50);
};
