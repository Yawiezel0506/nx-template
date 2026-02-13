import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { HydratedDocument, Schema as MongooseSchema } from 'mongoose';

import {
  ProductOrder as ProductOrderDto,
  ShoppingCart as ShoppingCartDto,
} from '@commerce/dtos';

export enum OutboxStatus {
  PENDING = 'pending',
}

@Schema({ _id: false })
export class AuditMetadata {
  @Prop({
    type: String,
  })
  callerType?: string;

  @Prop({
    type: String,
  })
  principalId?: string;

  @Prop({
    type: String,
  })
  channelId?: string;
}

@Schema({ _id: false })
export class EventPayload {
  @Prop({
    type: MongooseSchema.Types.Mixed,
  })
  shoppingCart?: ShoppingCartDto;

  @Prop({
    type: MongooseSchema.Types.Mixed,
  })
  productOrder?: ProductOrderDto;

  @Prop({
    type: AuditMetadata,
  })
  auditMetadata?: AuditMetadata;
}

@Schema({
  collection: 'commerce_outbox',
  timestamps: true,
  versionKey: false,
})
export class Outbox {
  @Prop({
    required: true,
  })
  eventType: string;

  @Prop({
    type: EventPayload,
    required: true,
  })
  eventPayload: EventPayload;

  @Prop({
    required: true,

    enum: OutboxStatus,
    default: OutboxStatus.PENDING,
  })
  status: OutboxStatus;
}

export type OutboxDocument = HydratedDocument<Outbox>;
export const OutboxSchema = SchemaFactory.createForClass(Outbox);
