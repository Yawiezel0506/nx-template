import { Injectable, NotImplementedException } from '@nestjs/common';

@Injectable()
export class ShoppingCartDeleteService {
  async remove(): Promise<void> {
    throw new NotImplementedException(
      'Shopping cart delete operation is not supported yet',
    );
  }
}
