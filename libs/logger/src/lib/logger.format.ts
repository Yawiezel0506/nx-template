import { inspect } from 'util';

import safeStringify from 'fast-safe-stringify';
import { Format } from 'logform';
import { format } from 'winston';

const clc = {
  bold: (text: string) => `\x1B[1m${text}\x1B[0m`,
  green: (text: string) => `\x1B[32m${text}\x1B[39m`,
  yellow: (text: string) => `\x1B[33m${text}\x1B[39m`,
  red: (text: string) => `\x1B[31m${text}\x1B[39m`,
  magentaBright: (text: string) => `\x1B[95m${text}\x1B[39m`,
  cyanBright: (text: string) => `\x1B[96m${text}\x1B[39m`,
  gray: (text: string) => `\x1B[90m${text}\x1B[39m`,
};

const nestLikeColorScheme: Record<string, (text: string) => string> = {
  info: clc.green,
  error: clc.red,
  warn: clc.yellow,
  debug: clc.magentaBright,
  verbose: clc.cyanBright,
  silly: clc.gray,
};

/**
 * Colorful console format for local development
 * Similar to Nest's built-in logger but with metadata
 */
const commerceConsoleFormat = (
  appName = 'Commerce',
  options: { colors?: boolean; prettyPrint?: boolean } = {
    colors: !process.env.NO_COLOR,
    prettyPrint: false,
  },
): Format =>
  format.printf(({ module, level, timestamp, message, ms, ...meta }) => {
    if ('undefined' !== typeof timestamp && typeof timestamp === 'string') {
      // Only format the timestamp to a locale representation if it's ISO 8601 format. Any format
      // that is not a valid date string will throw, just ignore it (it will be printed as-is).
      try {
        if (timestamp === new Date(timestamp).toISOString()) {
          timestamp = new Date(timestamp).toLocaleString();
        }
      } catch {
        // Invalid date format, keep original timestamp
      }
    }

    const color =
      (options.colors && nestLikeColorScheme[level]) ||
      ((text: string): string => text);
    const yellow = options.colors ? clc.yellow : (text: string): string => text;

    // Extract metadata - filter out winston internal fields
    const { requestId, stack, ...remainingMeta } = meta;
    const cleanMeta: Record<string, unknown> = {};
    Object.entries(remainingMeta).forEach(([key, value]) => {
      if (!['splat', Symbol.for('splat')].includes(key)) {
        cleanMeta[key] = value;
      }
    });

    const stringifiedMeta = safeStringify(cleanMeta);
    const formattedMeta = options.prettyPrint
      ? inspect(JSON.parse(stringifiedMeta), {
          colors: options.colors,
          depth: null,
        })
      : stringifiedMeta;

    // Format stack trace on single line if present
    const stackTrace =
      stack && typeof stack === 'string'
        ? ` ${clc.red(stack.replace(/\n/g, ' '))}`
        : '';

    const logLine =
      `${color(`[${appName}]`)} ` +
      `${yellow(level.charAt(0).toUpperCase() + level.slice(1))}\t` +
      ('undefined' !== typeof timestamp ? `${timestamp} ` : '') +
      ('undefined' !== typeof ms && typeof ms === 'string'
        ? ` ${yellow(ms)}\t`
        : '') +
      ('undefined' !== typeof module
        ? `${clc.cyanBright('[' + module + ']')} `
        : '') +
      ('undefined' !== typeof requestId &&
      typeof requestId === 'string' &&
      process.env['ENV'] !== 'local'
        ? `${clc.gray('[' + requestId + ']')} `
        : '') +
      `${color(String(message))}${stackTrace} - ` +
      `${formattedMeta}`;

    // Ensure the entire log is on a single line (critical for CloudWatch)
    return logLine.replace(/\n/g, ' ');
  });

/**
 * JSON format for production (CloudWatch, ECS, etc.)
 */
const commerceJsonFormat = (): Format => {
  return format.printf((info) => {
    const { timestamp, level, message, module, stack, ...meta } = info;

    const logEntry: Record<string, unknown> = {
      timestamp,
      level,
      message,
    };

    if (module) {
      logEntry.module = module;
    }

    if (stack) {
      // Replace newlines in stack traces to keep log on single line
      logEntry.stack =
        typeof stack === 'string' ? stack.replace(/\n/g, ' ') : stack;
    }

    // Flatten all metadata to top level
    Object.entries(meta).forEach(([key, value]) => {
      if (
        value !== undefined &&
        !['level', 'message', 'timestamp', 'splat', 'stack'].includes(key)
      ) {
        logEntry[key] = value;
      }
    });

    return safeStringify(logEntry);
  });
};

export const logUtilities = {
  format: {
    console: commerceConsoleFormat,
    json: commerceJsonFormat,
  },
  colors: clc,
};
