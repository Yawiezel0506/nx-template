import { Injectable } from '@nestjs/common';

import { HydratedDocument } from 'mongoose';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { PerformanceUtil } from '@commerce/tools';

import { TenantConnection } from '../connection';
import { TransactionCollectionCreationHandler } from './transaction-collection-creation.handler';

export interface TransactionDocument {
  name: string;
  doc: HydratedDocument<unknown>;
}

@Injectable()
export class UnitOfWorkService {
  private readonly logger: CommerceLogger;
  private readonly isLocalEnv: boolean;

  constructor(
    private readonly collectionCreationHandler: TransactionCollectionCreationHandler,
  ) {
    this.logger = createLogger(this.constructor.name);

    const env = process.env.ENV;
    this.isLocalEnv = !!env && env.toLowerCase() === 'local';
  }

  async commit(
    connection: TenantConnection,
    docs: TransactionDocument[],
  ): Promise<HydratedDocument<unknown>[]> {
    const tenantId = connection.db.databaseName;
    const documents = docs.map((d) => d.doc);

    const transactionStartTime = PerformanceUtil.mark();

    if (this.isLocalEnv) {
      const saved = await this.saveDocuments(docs);

      this.logger.debug('Documents committed (local env)', {
        tenantId,
        timings: saved.timings,
        totalTimeMs: PerformanceUtil.msFrom(transactionStartTime),
      });

      return saved.savedDocs;
    }

    const session = await connection.startSession();

    try {
      session.startTransaction();

      const { savedDocs, timings } = await this.saveDocuments(docs, session);

      await session.commitTransaction();

      this.logger.debug('Documents committed in transaction', {
        tenantId,
        timings,
        totalTimeMs: PerformanceUtil.msFrom(transactionStartTime),
      });

      return savedDocs;
    } catch (err) {
      await session.abortTransaction();

      if (this.isCollectionCreationInTransactionError(err)) {
        await this.collectionCreationHandler.handleTransactionCollectionCreationError(
          connection,
          tenantId,
          documents,
          err,
        );
      }

      throw err;
    } finally {
      await session.endSession();
    }
  }

  private async saveDocuments(
    docs: TransactionDocument[],
    session?: any,
  ): Promise<{
    savedDocs: HydratedDocument<unknown>[];
    timings: Record<string, number>;
  }> {
    const timings: Record<string, number> = {};
    const savedDocs: HydratedDocument<unknown>[] = [];

    for (const { name, doc } of docs) {
      const start = PerformanceUtil.mark();

      const saved = session ? await doc.save({ session }) : await doc.save();

      timings[`${name}SaveMs`] = PerformanceUtil.msFrom(start);
      savedDocs.push(saved);
    }

    return { savedDocs, timings };
  }

  private isCollectionCreationInTransactionError(error: unknown): boolean {
    return (
      error instanceof Error &&
      error.name === 'MongoServerError' &&
      error.message.includes('Cannot create namespace') &&
      error.message.includes('multi-document transaction')
    );
  }
}
