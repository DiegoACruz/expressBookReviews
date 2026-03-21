// Importamos express
const express = require('express');

// Importamos axios para peticiones async
const axios = require('axios');

// Importamos libros
let books = require("./booksdb.js");

// Importamos funciones de auth
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

// Creamos router público
const public_users = express.Router();

// Registro de usuario
public_users.post("/register", (req,res) => {

  const { username, password } = req.body; // Datos del body

  // Validamos datos
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  // Verificamos si ya existe
  if (isValid(username)) {
    return res.status(409).json({ message: "User already exists" });
  }

  // Guardamos usuario
  users.push({ username, password });

  return res.status(200).json({ message: "User successfully registered" });
});

// Obtener todos los libros
public_users.get('/', async function (req, res) {

  // Simulamos async con Promise
  const getBooks = new Promise((resolve, reject) => {
    resolve(books);
  });

  const data = await getBooks; // Esperamos resultado

  res.json(data); // Enviamos libros
});

// Buscar libro por ISBN (async/await con axios)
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

// Buscar por autor (Promise)
public_users.get('/author/:author', function (req, res) {

  axios.get('http://localhost:5000/')
    .then(response => {

      const books = Object.values(response.data);
      const author = req.params.author;

      const filteredBooks = books.filter(book => book.author === author);

      res.json(filteredBooks);

    })
    .catch(() => {
      res.status(500).json({ message: "Error fetching data" });
    });

});

// Buscar por título
public_users.get('/title/:title', function (req, res) {

  const title = req.params.title;

  const booksArray = Object.values(books);

  const filteredBooks = booksArray.filter(
    book => book.title === title
  );

  if (filteredBooks.length > 0) {
    res.json(filteredBooks);
  } else {
    res.status(404).json({
      message: "No books found with this title"
    });
  }
});

// Obtener reviews
public_users.get('/review/:isbn', function (req, res) {

  const isbn = req.params.isbn;

  const book = books[isbn];

  if (book) {
    res.json(book.reviews);
  } else {
    res.status(404).json({
      message: "Book not found"
    });
  }
});

// Exportamos router
module.exports.general = public_users;