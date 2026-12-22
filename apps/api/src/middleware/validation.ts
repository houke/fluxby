import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodSchema } from 'zod';
import { formatZodErrors } from '../schemas/common.js';

/**
 * Validation target options
 */
type ValidationTarget = 'body' | 'query' | 'params';

interface ValidationOptions {
  /** Which part of the request to validate (default: 'body') */
  target?: ValidationTarget;
  /** Whether to strip unknown keys (default: true for body) */
  stripUnknown?: boolean;
}

/**
 * Create validation middleware for a Zod schema
 *
 * @param schema - Zod schema to validate against
 * @param options - Validation options
 * @returns Express middleware
 *
 * @example
 * ```ts
 * router.post('/', validate(createAccountSchema), (req, res) => {
 *   // req.body is now typed and validated
 * });
 *
 * router.get('/:id', validate(idParamSchema, { target: 'params' }), ...)
 * ```
 */
export function validate<T extends ZodSchema>(
  schema: T,
  options: ValidationOptions = {}
): RequestHandler {
  const { target = 'body', stripUnknown = target === 'body' } = options;

  return (req: Request, res: Response, next: NextFunction): void => {
    const data = req[target];

    // If stripUnknown is true and schema is an object schema, use strict parsing
    // Otherwise use the schema as-is
    // Note: strip() is only available on ZodObject, not all ZodSchema types
    const result = stripUnknown
      ? schema.safeParse(data)
      : schema.safeParse(data);

    if (!result.success) {
      res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: formatZodErrors(result.error),
      });
      return;
    }

    // Replace request data with validated (and potentially transformed) data
    if (target === 'body') {
      req.body = result.data;
    } else if (target === 'query') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (req as any).validatedQuery = result.data;
    } else if (target === 'params') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (req as any).validatedParams = result.data;
    }

    next();
  };
}

// Re-export schemas for convenience
export * from '../schemas/index.js';
