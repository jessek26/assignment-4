// Books for bookstore API
let books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        genre: "Fiction",
        copiesAvailable: 5
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        genre: "Fiction",
        copiesAvailable: 3
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        genre: "Dystopian Fiction",
        copiesAvailable: 7
    }
    // Add more books if you'd like!
];

/* Create your REST API here with the following endpoints:
    'GET /api/books': 'Get all books',
    'GET /api/books/:id': 'Get a specific book',
    'POST /api/books': 'Add a new book',
    'PUT /api/books/:id': 'Update a book',
    'DELETE /api/books/:id': 'Delete a book'
*/

//Imports Express and creates an application instance
const express = require('express');
const app = express();
const port = 3000;

//Sets up middleware to parse JSON requests with app.use(express.json())
app.use(express.json());

//api homepage(root endpoint)
app.get('/', (req,res) => {
    res.json({
        message: 'Welcome to the Library API',
        endpoints: {
            "GET/api/books": "Get all books",
            "GET/api/books/:id": "Returns books by specified ID"
        }
    });
});

//gets all books 
app.get('/api/books', (req,res) => {
    res.json(books);
})

//Retrieve a specific book by ID
app.get('/api/books/:id', (req,res) => {
    const bookId = parseInt(req.params.id); //Use parseInt(req.params.id) to convert the ID to a number
    const book = books.find(b => b.id === bookId) //Use books.find() to locate the book

    if(book){
        res.json(book) //if book is found
    }
    else{
        return res.status(404).json({error: 'Book not found'}); //Return 404 error if book not found
    }
});

//Add a new book
app.post('/api/books', (req,res) => {
    const {title, author, genre, copiesAvailable } = req.body; //Access request data with req.body.title, req.body.author, etc.

    //Create a simple ID with books.length + 1
    const newBook = { 
        id: books.length + 1, 
        title,
        author,
        genre,
        copiesAvailable,
    }
    books.push(newBook); //Add the book to the array with books.push()

    return res.status(201).json(newBook); //Return the created book with status 201
});

//Update an existing book
app.put('/api/books/:id', (req,res) => {
    const bookId = parseInt(req.params.id);
    const {title, author, genre, copiesAvailable} = req.body

    //Find the book index using books.findIndex()
    const bookIndex = books.findIndex(b => b.id === bookId);

    //Return 404 error if book not found
    if(bookIndex === -1) {
        return res.status(404).json({error:
            'Book not found'
        });
    }
    
    //Update the book properties directly
    books[bookIndex] = {
        id: bookId,
        title,
        author,
        genre,
        copiesAvailable
    };
    res.json(books[bookIndex]);
});

//Remove a book
app.delete('/api/books/:id', (req,res) => {
    const bookId = parseInt(req.params.id);

    //Find the book index using books.findIndex()
    const bookIndex = books.findIndex(b => b.id === bookId);

    //Return 404 error if book not found
    if(bookIndex === -1) {
        return res.status(404).json({error:
            'Book not found'
        });
    };
    //Remove the book with books.splice()
    const deletedBook = books.splice(bookIndex, 1)[0]; 
    //return deleted book
    res.json({message: 'book successfully deleted', book: deletedBook});
});

//starts server
app.listen(port, () => {
    console.log(`Books API server running at http://localhost:${port}`);
});

if(require.main === module) {
    app.listen(port, () => {
        console.log(`Books API server running at http://localhost:${port}`);
    });
};

module.exports = app;





