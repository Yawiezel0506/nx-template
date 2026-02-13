export interface IPricingMapper<TSource, TDestination> {
  mapOne(source: TSource): TDestination | undefined;
  mapMany(sources: TSource[]): TDestination[];
}
