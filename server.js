const express = require('express');
//const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

//app.use(bodyParser.json());
app.use(express.json());

//Mock Database (In-Memory Array)
let books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        genre: "Classic",
        publicationYear: 1925,
        availability: true
    },
    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        genre: "Dystopian",
        publicationYear: 1949,
        availability: false
    }
];

//Routes

// 1. GET ALL BOOKS + SEARCH functionality 
app.get('/books', (req, res) => {
    const { title, author } = req.query;

    let results = books;

    // Filter by title if query param exists
    if (title) {
        results = results.filter(b => 
            b.title.toLowerCase().includes(title.toLowerCase())
        );
    }

    // Filter by author if query param exists
    if (author) {
        results = results.filter(b => 
            b.author.toLowerCase().includes(author.toLowerCase())
        );
    }

    res.json(results);
});

// 2. GET SINGLE BOOK BY ID
app.get('/books/:id', (req, res) => {
    const book = books.find(b => 
        b.id === parseInt(req.params.id)
    );
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
});

// 3. CREATE A NEW BOOK 
app.post('/books', (req, res) => {
    const { title, author, genre, publicationYear, availability } = req.body;

    // Basic validation
    if (!title || !author) {
        return res.status(400).json({ message: "Title and Author are required." });
    }

    const newBook = {
        id: books.length + 1, // Simple ID generation
        title,
        author,
        genre,
        publicationYear,
        availability: availability !== undefined ? availability : true 
    };

    books.push(newBook);
    res.status(201).json({ message: "Book added successfully", book: newBook });
});

// 4. UPDATE A BOOK 
app.put('/books/:id', (req, res) => {
    const book = books.find(b => 
        b.id === parseInt(req.params.id)
    );
    if (!book) return res.status(404).json({ message: "Book not found" });

    const { title, author, genre, publicationYear, availability } = req.body;

    // Update fields if they are provided in the request
    if (title) book.title = title;
    if (author) book.author = author;
    if (genre) book.genre = genre;
    if (publicationYear) book.publicationYear = publicationYear;
    if (availability !== undefined) book.availability = availability;

    res.json({ message: "Book updated successfully", book });
});

// 5. DELETE A BOOK 
app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => 
        b.id === parseInt(req.params.id)
    );
    if (bookIndex === -1) return res.status(404).json({ message: "Book not found" });

    const deletedBook = books.splice(bookIndex, 1);
    res.json({ message: "Book deleted successfully", book: deletedBook });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});