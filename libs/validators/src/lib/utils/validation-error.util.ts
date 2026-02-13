import { BadRequestException } from '@nestjs/common';

import { AxiosError } from 'axios';

/**
 * Extracts HTTP status code from an axios error
 * @param error - AxiosError
 * @returns HTTP status code or undefined if not found
 */
const extractStatus = (error: unknown): number | undefined => {
  const axiosError = error as AxiosError;
  return axiosError?.status || axiosError?.response?.status;
};

/**
 * Handles validation errors by throwing appropriate exceptions
 * @param error - The caught error (typically an axios error)
 * @param name - Entity name (e.g., "product-offering-price", "channel")
 * @param id - Entity identifier
 * @throws BadRequestException when status is 404 (with message: "Cannot find {name} with id: {id}")
 * @throws The original error for other status codes
 */
export const handleValidationError = (
  error: unknown,
  name: string,
  id: string,
): never => {
  const status = extractStatus(error);

  if (status === 404) {
    throw new BadRequestException(`Cannot find ${name} with id: ${id}`);
  }

  throw error;
};
