
import { request } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';
import { Env } from '../../config/env';

export async function createApiContext(): Promise<APIRequestContext> {
  return await request.newContext({
    baseURL: Env.BASE_URL,
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${Env.TOKEN}`,
    },
    ignoreHTTPSErrors: true,
    timeout: 30000,
  });
}
