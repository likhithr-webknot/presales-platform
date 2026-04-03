import { handleRouteError } from '@/lib/api/responses';

export async function withRouteHandler<T>(handler: () => Promise<T>): Promise<T | Response> {
  try {
    return await handler();
  } catch (error) {
    return handleRouteError(error);
  }
}
