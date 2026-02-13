import { Injectable, NotImplementedException } from '@nestjs/common';

/**
 * Use case for deleting a product order. Currently not implemented.
 */
@Injectable()
export class DeleteProductOrderUseCase {
  /**
   * Deletes a product order. Not implemented; throws NotImplementedException.
   * @param _tenantId - Tenant identifier (unused)
   * @param _id - Product order id (unused)
   * @throws NotImplementedException
   */
  async execute(_tenantId: string, _id: string): Promise<void> {
    throw new NotImplementedException(
      'Product order delete operation is not supported yet',
    );
  }
}
