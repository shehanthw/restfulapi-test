// fixtures.ts
import { test as base, expect } from '@playwright/test';
import { RestfulApiDev } from './api/restful-dev';

 interface ApiFixtures {
  restfulApiDev: RestfulApiDev;
}

export const test = base.extend<ApiFixtures>({
  restfulApiDev: async ({ request }, use) => {
    await use(new RestfulApiDev(request));
  }
});

export { expect };