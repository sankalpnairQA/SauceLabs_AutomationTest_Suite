import{test,expect} from '../../Fixtures/apiFixture';


test('Verify Get/posts returns 404 for an invalid endpoint',async ({api})=>{


    const response= await api.get('/InvalidEndpoint');

    expect(response.status()).toBe(404);


});