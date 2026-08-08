import axios from 'axios';

describe('Mocking Requests with Axios Interceptors', () => {

    test('should simulate SUCCESSFUL request', async () => {
        const interceptor = axios.interceptors.response.use((response) => {
            return {
                status: 200,
                data: { id: 100, title: 'Mocked Success Title' }
            };
        });

        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');

        expect(response.status).toBe(200);
        expect(response.data.title).toBe('Mocked Success Title');

        axios.interceptors.response.eject(interceptor);
    });

    test('should simulate FAILED request', async () => {
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                return Promise.reject(new Error('Mocked Server Error 500'));
            }
        );

        try {
            await axios.get('https://jsonplaceholder.typicode.com/invalid-url');
        } catch (error) {
            expect(error.message).toBe('Mocked Server Error 500');
        }

        axios.interceptors.response.eject(interceptor);
    });

});