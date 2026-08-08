import{test,expect} from '../../Fixtures/apiFixture';
import {createApiContext} from '../../utils/apiClient';


test('Get a non-existing post',async ({api})=>{

    const response= await api.get('posts/99999');

    //console.log(await response.status());
    //console.log(await response.text());

    expect(response.status()).toBe(404);

    const responseBody= await response.json();


    expect(responseBody).toEqual({});

});