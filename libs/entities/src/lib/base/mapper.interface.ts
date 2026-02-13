export interface IMapper<Entity, DTO> {
  toDTO(entity: Entity): DTO;
  toDTOs(entities: Entity[]): DTO[];
}
