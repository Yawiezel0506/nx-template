import { Injectable, ServiceUnavailableException } from '@nestjs/common';

import { HydratedDocument } from 'mongoose';

import { CommerceLogger, createLogger } from '@commerce/logger';

import { TenantConnection } from '../connection';

@Injectable()
export class TransactionCollectionCreationHandler {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(this.constructor.name);
  }

  /**
   * Handles collection creation error by ensuring collections exist and throwing appropriate exception
   */
  async handleTransactionCollectionCreationError(
    connection: TenantConnection,
    tenantId: string,
    documents: HydratedDocument<unknown>[],
    error: unknown,
  ): Promise<never> {
    this.logger.info(
      'Collection creation error during transaction, ensuring collections exist',
      {
        tenantId,
        error: error instanceof Error ? error.message : String(error),
      },
    );

    const collectionNames = documents.map((doc) => doc.collection.name);
    await this.ensureCollectionsExist(connection, collectionNames);

    throw new ServiceUnavailableException(
      'DB creation under process. Please try again',
    );
  }

  private async ensureCollectionsExist(
    connection: TenantConnection,
    collectionNamesToEnsure: string[],
  ): Promise<void> {
    const existingCollection = await connection.db
      .listCollections({}, { nameOnly: true })
      .toArray();
    const existingNames = new Set(existingCollection.map((c) => c.name));

    for (const name of collectionNamesToEnsure) {
      if (!existingNames.has(name)) {
        await connection.createCollection(name);
      }
    }
  }
}
