const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    
    // Importamos el objeto de libros desde la base de datos simulada
    const books = require('./booksdb.js');
    
    // Convertimos el objeto de libros a formato JSON legible
    // JSON.stringify convierte el objeto en string JSON
    // null, 2 sirve para formatearlo bonito (indentación)
    const booksJSON = JSON.stringify(books, null, 2);
    
    // Enviamos la respuesta al cliente con todos los libros
    res.send(booksJSON);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', async function (req, res) {
    try {
        const response = await axios.get('http://localhost:5000/');
        const books = response.data;

        const isbn = req.params.isbn;
        const book = books[isbn];

        if (book) {
            res.json(book);
        } else {
            res.status(404).json({ message: "Book not found" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error fetching data" });
    }
});
  
// Get book details based on author
public_users.get('/author/:author', async function (req, res) {
    try {
        const response = await axios.get('http://localhost:5000/');
        const books = Object.values(response.data);

        const author = req.params.author;

        const filteredBooks = books.filter(
            book => book.author === author
        );

        res.json(filteredBooks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching data" });
    }
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {

    const title = req.params.title;

    const booksArray = Object.values(books);

    const filteredBooks = booksArray.filter(
        book => book.title === title
    );

    if (filteredBooks.length > 0) {
        res.send(JSON.stringify(filteredBooks, null, 2));
    } else {
        res.status(404).json({
            message: "No books found with this title"
        });
    }
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {

    const isbn = req.params.isbn;

    const book = books[isbn];

    if (book) {
        res.send(JSON.stringify(book.reviews, null, 2));
    } else {
        res.status(404).json({
            message: "Book not found"
        });
    }
});

module.exports.general = public_users;
