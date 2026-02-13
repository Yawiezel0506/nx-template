import { ShoppingCartRoles } from '@commerce/auth';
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

export function getShoppingCartSwaggerConfig(
  port: number,
): SwaggerConfigOptions {
  return {
    title: 'Commerce Shopping Cart API',
    description:
      'TMF663-compliant Shopping Cart Management API. Implements Shopping Cart API (TMF663) with full endpoint support, field selection, pagination, and TMF-compliant error handling.\n\n## Features\n- Full TMF663 compliance\n- Comprehensive API documentation\n- Request/response examples\n- Field selection support\n- Pagination support',
    version: '1.0',
    port,
    apiGatewayUrl: getApiGatewayUrl(),
    apiGatewayPrefix: '/sc',
    requiredRole: ShoppingCartRoles.VIEW,
    tags: [
      {
        name: 'Shopping Cart',
        description: 'Shopping Cart Management endpoints',
      },
    ],
    contact: {
      name: 'API Support',
      email: 'support@commerce.example.com',
    },
  };
}
