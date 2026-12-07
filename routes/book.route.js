const express = require('express');
const app = express();
app.use(express.json());

const bookController = require('../controllers/book.controller');
const upload = require('../controllers/upload-cover').single('cover');

// Route to get all books
app.get('/', bookController.getAllBooks);

// Route to find a book
app.post('/find', bookController.findBook);

// Route to add a new book
app.post('/', upload, bookController.addBook);

// Route to update a book
app.put('/:id', upload, bookController.updateBook);

// Route to delete a book
app.delete('/:id', bookController.deleteBook);

module.exports = app;
