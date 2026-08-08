import {request,APIRequestContext} from '@playwright/test'

export async function createApiContext(): Promise<APIRequestContext> {
  return await request.newContext({
    baseURL: 'https://jsonplaceholder.typicode.com/'
  });
}