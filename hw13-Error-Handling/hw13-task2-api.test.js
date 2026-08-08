import axios from 'axios';


async function fetchPostsWithParamsAndHeaders() {
    const url = 'https://jsonplaceholder.typicode.com/posts';

    const config = {
        params: {
            userId: 1
        },
        headers: {
            'Custom-Header': 'MyHeaderValue',
            'Authorization': 'Bearer my-secret-token'
        }
    };

    return await axios.get(url, config);
}


test('should correctly include headers and params in the request', async () => {
    const response = await fetchPostsWithParamsAndHeaders();


    expect(response.status).toBe(200);


    expect(response.config.params).toEqual({ userId: 1 });


    expect(response.config.headers['Custom-Header']).toBe('MyHeaderValue');
    expect(response.config.headers['Authorization']).toBe('Bearer my-secret-token');

});