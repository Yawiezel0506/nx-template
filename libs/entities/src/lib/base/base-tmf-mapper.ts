import { cloneDeep } from 'lodash';

import { IMapper } from './mapper.interface';

export abstract class BaseTmfMapper<Entity, DTO> implements IMapper<
  Entity,
  DTO
> {
  abstract toDTO(entity: Entity): DTO;

  toDTOs(entities: Entity[]): DTO[] {
    return entities
      .filter((entity) => entity !== null)
      .map((entity) => this.toDTO(entity));
  }

  protected safeClone<T>(value: T): T {
    if (value === undefined || value === null) {
      return value;
    }
    return cloneDeep(value);
  }
}
