import { PatchMergeService } from './patch-merge.service';

import type { Mapper } from '../types';

type PatchMergeServiceTestAccess = {
  applyJsonMergePatch: (
    document: Mapper,
    jsonMergePatchPayload: Record<string, unknown>,
  ) => Mapper;
};

const patchMergeServiceTest =
  PatchMergeService as unknown as PatchMergeServiceTestAccess;

describe('PatchMergeService', () => {
  describe('applyJsonMergePatch', () => {
    describe('Standard RFC 7396 behavior', () => {
      it('should replace primitive values', () => {
        const target = { name: 'John', age: 30 };
        const source = { name: 'Jane' };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({ name: 'Jane', age: 30 });
      });

      it('should merge nested objects recursively', () => {
        const target = {
          user: { name: 'John', age: 30, city: 'NYC' },
        };
        const source = {
          user: { name: 'Jane', age: 25 },
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({
          user: { name: 'Jane', age: 25, city: 'NYC' },
        });
      });

      it('should replace string arrays (primitives)', () => {
        const target = { tags: ['tag1', 'tag2', 'tag3'] };
        const source = { tags: ['tag4', 'tag5'] };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({ tags: ['tag4', 'tag5'] });
      });

      it('should replace number arrays (primitives)', () => {
        const target = { numbers: [1, 2, 3] };
        const source = { numbers: [4, 5] };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({ numbers: [4, 5] });
      });

      it('should replace object arrays entirely', () => {
        const target = {
          items: [
            { id: '01', quantity: 2 },
            { id: '02', quantity: 5 },
          ],
        };
        const source = {
          items: [{ id: '03', quantity: 10 }],
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result.items).toEqual([{ id: '03', quantity: 10 }]);
      });
    });

    describe('Nested objects', () => {
      it('should merge deeply nested objects', () => {
        const target = {
          level1: {
            level2: {
              level3: { value: 'original', other: 'keep' },
            },
          },
        };
        const source = {
          level1: {
            level2: {
              level3: { value: 'updated' },
            },
          },
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({
          level1: {
            level2: {
              level3: { value: 'updated', other: 'keep' },
            },
          },
        });
      });

      it('should replace arrays within nested objects', () => {
        const target = {
          user: {
            tags: ['tag1', 'tag2'],
            name: 'John',
          },
        };
        const source = {
          user: {
            tags: ['tag3'],
          },
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({
          user: {
            tags: ['tag3'],
            name: 'John',
          },
        });
      });
    });

    describe('Edge cases', () => {
      it('should handle empty target object', () => {
        const target = {};
        const source = { name: 'John', age: 30 };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({ name: 'John', age: 30 });
      });

      it('should handle empty source object', () => {
        const target = { name: 'John', age: 30 };
        const source = {};
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({ name: 'John', age: 30 });
      });

      it('should handle empty target array', () => {
        const target = {
          items: [],
        };
        const source = {
          items: [{ id: '01', quantity: 2 }],
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result.items).toEqual([{ id: '01', quantity: 2 }]);
      });

      it('should handle empty source array', () => {
        const target = {
          items: [{ id: '01', quantity: 2 }],
        };
        const source = {
          items: [],
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result.items).toEqual([]);
      });

      it('should mutate original target object', () => {
        const target = {
          items: [{ id: '01', quantity: 2 }],
        };
        const source = {
          items: [{ id: '02', quantity: 3 }],
        };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        // Method mutates target in place and returns it (for Mongoose documents)
        expect(result).toBe(target);
        expect(target.items).toEqual([{ id: '02', quantity: 3 }]);
      });

      it('should not mutate original source object', () => {
        const target = {
          items: [{ id: '01', quantity: 2 }],
        };
        const source = {
          items: [{ id: '02', quantity: 3 }],
        };
        const originalSource = JSON.parse(JSON.stringify(source));
        patchMergeServiceTest.applyJsonMergePatch(target, source);
        expect(source).toEqual(originalSource);
      });

      it('should handle null values in source (treated as regular values)', () => {
        const target = { name: 'John', age: 30 };
        const source = { age: null };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result).toEqual({ name: 'John', age: null });
      });

      it('should handle undefined values', () => {
        const target = { name: 'John', age: 30 };
        const source = { age: undefined };
        const result = patchMergeServiceTest.applyJsonMergePatch(
          target,
          source,
        );
        expect(result.age).toBeUndefined();
      });
    });
  });
});
