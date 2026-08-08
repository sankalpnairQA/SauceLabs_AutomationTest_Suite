import{test,expect} from '../../Fixtures/apiFixture';
import {createApiContext} from '../../utils/apiClient';
import {createPostPayload} from '../../test-data/createPostData';




test('Verify a new post is successfully created using POST/posts',async ({api})=>{
    
    const response= await api.post(
        'posts',{data:createPostPayload

        });

    expect(response.status()).toBe(201);
    const responseData= await response.json();

    expect(responseData.title).toBe(createPostPayload.title);
    expect(responseData.body).toBe(createPostPayload.body);
    expect(responseData.userId).toBe(createPostPayload.userId);
    });