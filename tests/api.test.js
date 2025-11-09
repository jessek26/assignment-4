const request = require('supertest');
const app = require('../server');

describe('Books API', () => { 
    //test for GET all
    test('should return all books', async () =>{
        const response = await request(app).get('/api/books');
        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(3);
    })
    //test for GET by ID
    test('should return book by ID', async () => {
        const response = await request(app).get('/api/books/1');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
        expect(response.body).toHaveProperty('title');
    })
    //test for GET by id error handling 
    test('should return 404 for non-existent book', async () => {
        const response = await request(app).get('/api/books/999');
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error');
    })
    //test for POTST endpoints 
    test('should create new book', async () => {
        const newBook ={ 
            "title": "It",
            "author": "Stephen King",
            "genre": "Horror",
            "copiesAvailable": 4
        };
        const response = await request(app)
            .post('/api/books')
            .send(newBook);
            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body.title).toBe('It');
    })
    //Testing PUT endpoints
    test('should update existing book', async () =>{
        const updatedBook = {
            id: 3,
            title: "1984",
            author: "George Orwell",
            genre: "Dystopian Fiction",
            copiesAvailable: 6
        };
        const response = await request(app)
            .put('/api/books/3')
            .send(updatedBook);
        expect(response.status).toBe(200);
        expect(response.body.copiesAvailable).toBe(6);
    })
    //Testing DELETE endpoints
    test('should delete existing book', async () => {
        const response = await request(app).delete('/api/books/1');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message');
    })
});
