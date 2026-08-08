import{test,expect} from '../../Fixtures/apiFixture';


test('Verify an existing post is successfully returned using Get/posts/{id}',async ({api})=>{

    const response= await api.get('posts/1');
    expect(response.status()).toBe(200);

    const responseBody= await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
    expect(responseBody.body).toBe('quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto');
});

