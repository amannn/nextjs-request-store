import {AsyncLocalStorage} from 'node:async_hooks';

type RequestState = {
  requestId: string;
  serviceAuthorization: string;
};

// Next.js compiles this file as part of app code and then `server.ts` uses a
// separate instance of this file. This allows us to share the same instance
// across both bundles, while keeping requests isolated.
globalThis.__requestStore ??= new AsyncLocalStorage<RequestState>();

export const requestStore = globalThis.__requestStore;

declare global {
  var __requestStore: AsyncLocalStorage<RequestState> | undefined;
}
