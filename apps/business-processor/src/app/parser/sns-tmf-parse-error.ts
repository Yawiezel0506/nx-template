export type SnsTmfParsePhase = 'json' | 'validation';

export class SnsTmfParseError extends Error {
  constructor(
    readonly phase: SnsTmfParsePhase,
    readonly messageId?: string,
    readonly subject?: string,
    readonly cause?: unknown,
    readonly validationErrors?: unknown,
  ) {
    const parts = ['SNS TMF parse failed', `phase=${phase}`];
    if (messageId) parts.push(`messageId=${messageId}`);
    if (subject) parts.push(`subject=${subject}`);
    super(parts.join(', '));
    this.name = 'SnsTmfParseError';
  }
}
