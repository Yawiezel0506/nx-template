/**
 * Performance measurement utilities using high-resolution time
 */
export class PerformanceUtil {
  /**
   * Marks the start of a timing measurement
   * @returns High-resolution timestamp in nanoseconds
   */
  static mark(): bigint {
    return process.hrtime.bigint();
  }

  /**
   * Calculates duration in milliseconds from a start mark
   * @param start - Start timestamp from mark()
   * @returns Duration in milliseconds (rounded to nearest integer)
   */
  static msFrom(start: bigint): number {
    const end = process.hrtime.bigint();
    return Number((end - start) / BigInt(1000000));
  }
}
