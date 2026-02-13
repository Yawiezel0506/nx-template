import * as winston from 'winston';

import { getEnvVariable } from '@commerce/tools';

import { logUtilities } from './logger.format';

import type { CommerceLogger } from './logger.interface';

const logLevel = getEnvVariable('LOG_LEVEL') || 'info';

// Detect environment - use colorful logs in development, JSON in production/AWS
const isLocal = getEnvVariable('ENV') === 'local';

/**
 * Add requestId from CXReqContext to log metadata
 */
const addRequestIdFormat = winston.format((info) => {
  try {
    // Lazy load to avoid circular dependency
    const { CX } = require('@commerce/request');
    const cxReqContext = CX.getCurrentContext();
    if (cxReqContext) {
      const requestId = cxReqContext.getRequestId();
      if (requestId) {
        info.requestId = requestId;
      }
    }
  } catch {
    // CX not available yet or no context
  }
  return info;
});

/**
 * Sanitize string values in log entries to ensure single-line output
 * Replaces newlines and carriage returns with spaces in strings only
 */
const sanitizeStringsFormat = winston.format((info) => {
  for (const [key, value] of Object.entries(info)) {
    if (typeof value === 'string') {
      info[key] = value.replace(/[\r\n]+/g, ' ');
    }
  }
  return info;
});

/**
 * Get the appropriate log format based on environment
 * - AWS/Production: JSON format for CloudWatch Insights
 * - Local: Colorful console format for better readability
 */
function getLogFormat() {
  const baseFormats = [
    winston.format.timestamp({ format: 'YYYY-MM-DDTHH:mm:ss.SSSZ' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    addRequestIdFormat(),
    sanitizeStringsFormat(),
  ];

  if (isLocal) {
    // Colorful console format for local development
    return winston.format.combine(
      ...baseFormats,
      logUtilities.format.console('Commerce', { colors: true }),
    );
  } else {
    // JSON format for production/AWS - better for CloudWatch Insights
    return winston.format.combine(...baseFormats, logUtilities.format.json());
  }
}

/**
 * Base winston logger instance
 */
const baseLogger = winston.createLogger({
  level: logLevel,
  format: getLogFormat(),
  defaultMeta: {},
  transports: [new winston.transports.Console()],
});

/**
 * Logger class with static create method (Lambda-style pattern)
 * Returns winston.Logger directly for maximum flexibility
 */
export class Logger {
  private static logger = baseLogger;

  /**
   * Creates a child logger with the given module/context name
   * @param context - The context or module name for the logger
   * @returns A winston.Logger instance with the context attached
   */
  static create(context: string): winston.Logger {
    return this.logger.child({ module: context });
  }
}

/**
 * Creates a logger with context/module name
 * Returns a CommerceLogger interface for type-safe logging
 * Implementation uses Logger.create() internally
 */
export function createLogger(moduleName: string): CommerceLogger {
  const winstonLogger = Logger.create(moduleName);

  return {
    error: (message: string, context?: Record<string, unknown>) => {
      winstonLogger.error(message, context);
    },
    warn: (message: string, context?: Record<string, unknown>) => {
      winstonLogger.warn(message, context);
    },
    info: (message: string, context?: Record<string, unknown>) => {
      winstonLogger.info(message, context);
    },
    verbose: (message: string, context?: Record<string, unknown>) => {
      winstonLogger.verbose(message, context);
    },
    debug: (message: string, context?: Record<string, unknown>) => {
      winstonLogger.debug(message, context);
    },
    silly: (message: string, context?: Record<string, unknown>) => {
      winstonLogger.silly(message, context);
    },
  };
}
