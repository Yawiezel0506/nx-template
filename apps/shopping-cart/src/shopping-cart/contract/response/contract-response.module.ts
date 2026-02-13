import { Module } from '@nestjs/common';

import { EntitiesModule } from '@commerce/entities';

import { CartItemRelationshipMapper } from './mappers/cart-item-relationship.mapper';
import { CartItemMapper } from './mappers/cart-item.mapper';
import { CartPriceEntityMapper } from './mappers/cart-price-entity.mapper';
import { CartPriceMapper } from './mappers/cart-price.mapper';
import { CartTermMapper } from './mappers/cart-term.mapper';
import { ContactMediumMapper } from './mappers/contact-medium.mapper';
import { MediumCharacteristicMapper } from './mappers/medium-characteristic.mapper';
import { ShoppingCartMapper } from './mappers/shopping-cart.mapper';

const MAPPERS = [
  MediumCharacteristicMapper,
  CartItemRelationshipMapper,
  CartTermMapper,
  ContactMediumMapper,
  CartPriceEntityMapper,
  CartPriceMapper,
  CartItemMapper,
  ShoppingCartMapper,
];

@Module({
  imports: [EntitiesModule],
  providers: [...MAPPERS],
  exports: [...MAPPERS],
})
export class ContractResponseModule {}
