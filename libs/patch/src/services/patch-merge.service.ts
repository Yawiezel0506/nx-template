import { BadRequestException } from '@nestjs/common';

import * as fastJsonPatch from 'fast-json-patch';

import {
  getPatchContentTypeFromString,
  PatchContentType,
} from '../utils/content-type';

import type { Mapper, UpdatePayload } from '../types';

export class PatchMergeService {
  /**
   * Merges an update payload with an existing document from the database.
   * Merges directly into the document, preserving DB fields automatically.
   *
   * @param existingDocument - The document retrieved from database
   * @param updatePayload - The update payload (JSON Merge Patch DTO or JSON Patch operations)
   * @param contentTypeHeader - Content-Type header to determine patch format
   * @returns The merged document (mutated in place)
   */
  static mergeDocument(
    existingDocument: Mapper,
    updatePayload: UpdatePayload,
    contentTypeHeader: string | undefined,
  ): Mapper {
    const patchContentType = getPatchContentTypeFromString(contentTypeHeader);

    // Apply patch directly to Mongoose document (mutates in place)
    this.applyPatch(existingDocument, updatePayload, patchContentType);

    return existingDocument;
  }

  /**
   * Applies a patch (JSON Patch or JSON Merge Patch) to a document.
   * Mutates the document in place.
   *
   * @param document - The document to patch (mutated in place)
   * @param updatePayload - The update payload to apply
   * @param contentType - The detected content type (JSON_PATCH or JSON_MERGE_PATCH)
   * @returns The patched document (same reference, mutated)
   */
  static applyPatch(
    document: Mapper,
    updatePayload: UpdatePayload,
    contentType: PatchContentType,
  ): Mapper {
    if (contentType === PatchContentType.JSON_PATCH) {
      return this.applyJsonPatch(
        document,
        updatePayload as fastJsonPatch.Operation[],
      );
    }

    return this.applyJsonMergePatch(document, updatePayload as Mapper);
  }

  /**
   * Applies JSON Patch (RFC 6902) operations to a document.
   * Mutates the document in place using fast-json-patch's mutateDocument parameter.
   *
   * TODO: Validate if markModified() needs to be called for Mongoose documents
   * when modifying nested arrays (e.g., cartItem, productOrderItem) to ensure
   * Mongoose properly tracks changes.
   */
  private static applyJsonPatch(
    document: Mapper,
    jsonPatchOperations: fastJsonPatch.Operation[],
  ): Mapper {
    const patchResult = fastJsonPatch.applyPatch(
      document,
      jsonPatchOperations,
      true, // validateOperation: true
      true, // mutateDocument: true - mutates original document
    );

    this.validatePatchResult(patchResult);

    return document;
  }

  /**
   * Applies JSON Merge Patch (RFC 7396) to a document.
   * Mutates the document in place.
   *
   * TODO: Validate if markModified() needs to be called for Mongoose documents
   * when modifying nested arrays (e.g., cartItem, productOrderItem) to ensure
   * Mongoose properly tracks changes.
   */
  private static applyJsonMergePatch(
    document: Mapper,
    jsonMergePatchPayload: Mapper,
  ): Mapper {
    const doc = document as unknown as Record<string, unknown>;

    for (const [key, value] of Object.entries(jsonMergePatchPayload)) {
      doc[key] = this.mergeElement(doc[key], value);
    }

    return document;
  }

  /**
   * Recursively merges an element from the patch into the target.
   * Objects are merged recursively, arrays and primitives are replaced entirely.
   */
  private static mergeElement(
    targetElement: unknown,
    patchElement: unknown,
  ): unknown {
    // If patch is an object (not array), recursively merge nested objects
    if (
      typeof patchElement === 'object' &&
      patchElement !== null &&
      !Array.isArray(patchElement)
    ) {
      // If target is not an object, initialize it as empty object
      if (
        typeof targetElement !== 'object' ||
        targetElement === null ||
        Array.isArray(targetElement)
      ) {
        targetElement = {};
      }

      const mergedTargetObject = targetElement as Record<string, unknown>;
      const patchObject = patchElement as Record<string, unknown>;

      // Recursively merge each property
      Object.keys(patchObject).forEach((key) => {
        mergedTargetObject[key] = this.mergeElement(
          mergedTargetObject[key],
          patchObject[key],
        );
      });

      return mergedTargetObject;
    }

    // For arrays, primitives, or null: replace entirely
    return patchElement;
  }

  /**
   * Validates the result from a JSON Patch operation.
   * Throws BadRequestException if validation fails.
   */
  private static validatePatchResult(
    patchResult: fastJsonPatch.PatchResult<Mapper> | undefined,
  ): void {
    if (!patchResult || patchResult.newDocument === undefined) {
      throw new BadRequestException({
        code: 'PATCH_APPLICATION_ERROR',
        message: 'JSON Patch application failed',
        reason: !patchResult
          ? 'The patch result is invalid or empty'
          : 'The patched document could not be generated',
      });
    }

    // Convert PatchResult (array-like) to proper array and filter out undefined entries
    const operationResults = Array.from(patchResult).filter(
      (result): result is fastJsonPatch.OperationResult<Mapper> =>
        result !== undefined,
    );

    const failedTestOperations = operationResults
      .map((operationResult, index) => ({
        index,
        passed: operationResult.test !== false,
      }))
      .filter((test) => test.passed === false);

    if (failedTestOperations.length > 0) {
      throw new BadRequestException({
        code: 'PATCH_TEST_FAILED',
        message: 'JSON Patch test operation(s) failed',
        reason: `Test operation(s) at index(es) ${failedTestOperations.map((f) => f.index).join(', ')} failed`,
      });
    }
  }
}
