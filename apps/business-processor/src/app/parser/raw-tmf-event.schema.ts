import { z } from 'zod';

const auditMetadataSchema = z
  .object({
    channelId: z.string().optional(),
    callerType: z.string().optional(),
    principalId: z.string().optional(),
    principalName: z.string().optional(),
    businessUnit: z.string().optional(),
  })
  .optional();

const eventSchema = z
  .object({
    auditMetadata: auditMetadataSchema,
  })
  .catchall(z.unknown());

const contextSchema = z
  .object({
    domain: z.string().optional(),
    version: z.string().optional(),
  })
  .catchall(z.unknown())
  .optional();

export const rawTmfEventSchema = z
  .object({
    eventId: z.string(),
    eventTime: z.string().refine((s) => !Number.isNaN(Date.parse(s)), {
      message: 'eventTime must be a valid ISO datetime',
    }),
    eventType: z.string(),
    tenantId: z.string(),
    event: eventSchema,
    context: contextSchema,
  })
  .catchall(z.unknown());

export type RawTmfEvent = z.infer<typeof rawTmfEventSchema>;
