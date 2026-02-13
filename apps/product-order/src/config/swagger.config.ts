import { ProductOrderRoles } from '@commerce/auth';
import type { SwaggerConfigOptions } from '@commerce/swagger';

function getApiGatewayUrl(): string | undefined {
  const env = process.env.ENV;
  if (!env) {
    return undefined;
  }

  const envLower = env.toLowerCase();

  if (envLower === 'dbs-dev' || envLower === 'dev') {
    return 'https://commerce-v3-api.dbs-dev.amdocs-dbs.cloud';
  }

  if (envLower === 'ppe') {
    return 'https://commerce-v3-api.ppe.amdocs-dbs.cloud';
  }

  if (envLower === 'prod' || envLower === 'production') {
    return 'https://commerce-v3-api.amdocs-dbs.com';
  }

  return undefined;
}

export function getProductOrderSwaggerConfig(
  port: number,
): SwaggerConfigOptions {
  return {
    title: 'Commerce Product Order API',
    description:
      'TMF622-compliant Product Order Management API. Implements Product Order API (TMF622) and Cancel Product Order API (TMF622) with full endpoint support, field selection, pagination, and TMF-compliant error handling.\n\n## Features\n- Full TMF622 compliance\n- Comprehensive API documentation\n- Request/response examples\n- Field selection support\n- Pagination support',
    version: '1.0',
    port,
    apiGatewayUrl: getApiGatewayUrl(),
    apiGatewayPrefix: '/po',
    requiredRole: ProductOrderRoles.VIEWER,
    tags: [
      {
        name: 'Product Order',
        description: 'Product Order Management endpoints',
      },
      {
        name: 'Cancel Product Order',
        description: 'Cancel Product Order endpoints',
      },
    ],
    contact: {
      name: 'API Support',
      email: 'support@commerce.example.com',
    },
  };
}
