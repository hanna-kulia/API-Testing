import axios from 'axios';

describe('Main Task: JSONPlaceholder API Tests', () => {
    test('GET /posts - should return status 200 and an array of 100 posts', async () => {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.data)).toBe(true);
        expect(response.data.length).toBe(100);
    });

    test('GET /posts/1 - should return post with id = 1', async () => {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');

        expect(response.status).toBe(200);
        expect(response.data.id).toBe(1);
        expect(response.data).toHaveProperty('title');
        expect(response.data).toHaveProperty('body');
    });

    test('GET /posts/1/comments - should return comments belonging to postId 1', async () => {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1/comments');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.data)).toBe(true);
        expect(response.data.length).toBeGreaterThan(0);

        const allBelongToPost1 = response.data.every((comment) => comment.postId === 1);
        expect(allBelongToPost1).toBe(true);
    });

    test('POST /posts - should create a new post and return status 201', async () => {
        const newPostData = {
            title: 'QA Automation Test',
            body: 'Testing API endpoints using Axios and Jest',
            userId: 1,
        };

        const response = await axios.post('https://jsonplaceholder.typicode.com/posts', newPostData);

        expect(response.status).toBe(201);
        expect(response.data.title).toBe(newPostData.title);
        expect(response.data.body).toBe(newPostData.body);
        expect(response.data).toHaveProperty('id');
    });

    test('POST /comments - should create a new comment and return status 201', async () => {
        const newCommentData = {
            name: 'John Doe',
            email: 'johndoe@example.com',
            body: 'Great article on API test automation!',
            postId: 1,
        };

        const response = await axios.post('https://jsonplaceholder.typicode.com/comments', newCommentData);

        expect(response.status).toBe(201);
        expect(response.data.email).toBe(newCommentData.email);
        expect(response.data).toHaveProperty('id');
    });

});