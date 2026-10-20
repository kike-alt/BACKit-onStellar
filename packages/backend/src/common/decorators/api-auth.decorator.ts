import { applyDecorators } from '@nestjs/common';
import { ApiBearerAuth, ApiUnauthorizedResponse } from '@nestjs/swagger';

/**
 * Marks a controller or route as requiring a JWT in Swagger UI.
 * Get a token from POST /auth/verify, click "Authorize" and paste it without the "Bearer " prefix.
 */
export const ApiAuth = () =>
  applyDecorators(
    ApiBearerAuth('JWT-auth'),
    ApiUnauthorizedResponse({
      description: 'Missing or invalid Bearer token',
      schema: {
        example: {
          statusCode: 401,
          message: 'Missing or malformed Authorization header',
          error: 'Unauthorized',
        },
      },
    }),
  );
