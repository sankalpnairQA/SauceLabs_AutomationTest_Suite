import {test as base,expect,APIRequestContext} from '@playwright/test';
import {createApiContext} from '../utils/apiClient';


type ApiTestFixtures = {
    api: APIRequestContext;
};

export const test = base.extend<ApiTestFixtures>
    ({

    api: async ({}, use) => {
        const api = await createApiContext();
        await use(api);
        await api.dispose();
    }
});


    export {expect} from '@playwright/test';