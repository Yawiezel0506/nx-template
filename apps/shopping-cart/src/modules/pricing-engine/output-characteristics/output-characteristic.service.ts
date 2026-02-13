import { Injectable } from '@nestjs/common';

import { isEqual } from 'lodash';

import {
  Characteristic,
  ProductSpecificationCharacteristicValueUse,
} from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';

/**
 * Service responsible for processing output characteristics from pricing evaluation
 * and merging them with existing product characteristics.
 */
@Injectable()
export class OutputCharacteristicService {
  private readonly logger: CommerceLogger;

  constructor() {
    this.logger = createLogger(this.constructor.name);
  }

  mergeCharacteristics(
    outputCharacteristics: ProductSpecificationCharacteristicValueUse[],
    existingCharacteristics?: Characteristic[],
  ): Characteristic[] {
    if (!outputCharacteristics || outputCharacteristics.length === 0) {
      return existingCharacteristics || [];
    }

    const outputCharacteristicMap = new Map<
      string,
      { values: unknown[]; type?: string }
    >();

    // Aggregate all output characteristic values by name
    outputCharacteristics.forEach((charValueUse) => {
      this.processOutputCharacteristic(charValueUse, outputCharacteristicMap);
    });

    // Convert aggregated characteristics to Characteristic objects
    const outputChars: Characteristic[] = [];
    outputCharacteristicMap.forEach((data, key) => {
      outputChars.push(this.createCharacteristic(key, data.values, data.type));
    });

    // Merge with existing characteristics, avoiding duplicates
    return this.mergeCharacteristicArrays(
      existingCharacteristics || [],
      outputChars,
    );
  }

  /**
   * Merge two characteristic arrays, removing duplicates
   */
  private mergeCharacteristicArrays(
    existing: Characteristic[],
    newChars: Characteristic[],
  ): Characteristic[] {
    const result = [...existing];

    for (const newChar of newChars) {
      // Check if this characteristic already exists (by deep equality)
      const isDuplicate = result.some((existingChar) =>
        isEqual(existingChar, newChar),
      );

      if (!isDuplicate) {
        result.push(newChar);
      }
    }

    return result;
  }

  /**
   * Process a single output characteristic and aggregate its values
   */
  private processOutputCharacteristic(
    charValueUse: ProductSpecificationCharacteristicValueUse,
    outputCharacteristicMap: Map<string, { values: unknown[]; type?: string }>,
  ): void {
    const characteristicName = charValueUse.name;
    if (!characteristicName) return;

    const characteristicValues =
      charValueUse.productSpecCharacteristicValue || [];

    // Extract and flatten all values
    const flattenedValues = characteristicValues
      .map((charValue) => charValue.value)
      .flat()
      .filter((v) => v !== undefined && v !== null);

    if (flattenedValues.length === 0) return;

    // Get @type if it's different from the default
    const characteristicType =
      charValueUse['@type'] &&
      charValueUse['@type'] !== 'ProductSpecificationCharacteristicValueUse'
        ? charValueUse['@type']
        : undefined;

    if (outputCharacteristicMap.has(characteristicName)) {
      // Aggregate with existing values
      const existing = outputCharacteristicMap.get(characteristicName)!;
      outputCharacteristicMap.set(characteristicName, {
        values: [...existing.values, ...flattenedValues],
        // Keep the type if it was set, or use the new one if not
        type: existing.type || characteristicType,
      });
    } else {
      // Add new characteristic
      outputCharacteristicMap.set(characteristicName, {
        values: flattenedValues,
        type: characteristicType,
      });
    }
  }

  /**
   * Create a Characteristic object from name and values
   */
  private createCharacteristic(
    name: string,
    values: unknown[],
    type?: string,
  ): Characteristic {
    const characteristic = new Characteristic();
    characteristic.name = name;

    if (values.length === 1) {
      // Single value
      characteristic.value = values[0];
      characteristic.valueType = typeof values[0];
    } else {
      // Multiple values - store as array
      characteristic.value = values;
      characteristic.valueType = `${typeof values[0]}Array`;
    }

    // Set @type if it's different from the default
    if (type) {
      characteristic['@type'] = type;
    }

    return characteristic;
  }
}
