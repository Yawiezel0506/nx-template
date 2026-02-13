import { businessProcessorEnvSchema } from './config/env.schema';

const validateEnvironmentVariables = (): void => {
  const { error } = businessProcessorEnvSchema.validate(process.env, {
    allowUnknown: true,
    stripUnknown: false,
    abortEarly: false,
  });

  if (error) {
    const errorMessages = error.details
      .map((detail) => detail.message)
      .join(', ');
    throw new Error(`Environment variable validation failed: ${errorMessages}`);
  }
};

export { validateEnvironmentVariables };
