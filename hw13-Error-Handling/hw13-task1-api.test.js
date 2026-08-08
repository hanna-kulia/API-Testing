import axios from 'axios';


async function fetchInvalidUrl() {
    try {
        await axios.get('https://jsonplaceholder.typicode.com/invalid-endpoint-12345');
    } catch (error) {
        return `Error occurred: ${error.message}`;
    }
}


test('should handle invalid URL and return 404 error message', async () => {
    const result = await fetchInvalidUrl();

    expect(result).toBeDefined();
    expect(result).toContain('Request failed with status code 404');
});
