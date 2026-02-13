import { Injectable } from '@nestjs/common';

import { ProductOrder } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import { PerformanceUtil } from '@commerce/tools';

import { ProductOrderAssembler } from '../../business/product-order.assembler';
import { ProductOrderMapper } from '../../contract/response';
import { GetProductOrderByIdUseCase } from '../get-product-order-by-id/get-product-order-by-id.usecase';

@Injectable()
export class AcknowledgeProductOrderUseCase {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly getProductOrderByIdUseCase: GetProductOrderByIdUseCase,
    private readonly productOrderAssembler: ProductOrderAssembler,
    private readonly productOrderMapper: ProductOrderMapper,
  ) {
    this.logger = createLogger(AcknowledgeProductOrderUseCase.name);
  }

  async execute(tenantId: string, id: string): Promise<ProductOrder> {
    const document = await this.getProductOrderByIdUseCase.findOneDocument(
      tenantId,
      id,
    );

    await this.productOrderAssembler.acknowledge(document);

    const saveStartTime = PerformanceUtil.mark();
    await document.save();
    const saveTime = PerformanceUtil.msFrom(saveStartTime);

    this.logger.info('Product order acknowledged', {
      tenantId,
      id,
      saveTimeMs: saveTime,
    });

    return this.productOrderMapper.toDTO(document);
  }
}
