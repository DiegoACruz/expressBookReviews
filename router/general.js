// Importa el framework Express
const express = require('express');

// Importa Axios para hacer solicitudes HTTP (simula llamadas a API)
const axios = require('axios');

// Importa la base de datos de libros (objeto local)
let books = require("./booksdb.js");

// Crea un router para manejar rutas públicas
const public_users = express.Router();


// 📚 Obtener todos los libros
public_users.get('/', async function (req, res) {
  try {
    // Hace una petición GET al mismo servidor (simulación de API)
    const response = await axios.get('http://localhost:5000/');
    
    // Devuelve la respuesta obtenida
    return res.status(200).json(response.data);

  } catch (error) {
    // Manejo de errores si falla la petición
    return res.status(500).json({ message: "Error retrieving books" });
  }
});


// 🔎 Obtener libro por ISBN
public_users.get('/isbn/:isbn', async function (req, res) {

  // Extrae el parámetro ISBN de la URL
  const isbn = req.params.isbn;

  try {
    // Hace una petición al endpoint correspondiente con el ISBN
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);

    // Devuelve la información del libro
    return res.status(200).json(response.data);

  } catch (error) {
    // Manejo de error
    return res.status(500).json({ message: "Error retrieving book by ISBN" });
  }
});


// 👨‍💼 Obtener libros por autor
public_users.get('/author/:author', async function (req, res) {

  // Extrae el autor desde la URL
  const author = req.params.author;

  try {
    // Llama al endpoint filtrando por autor
    const response = await axios.get(`http://localhost:5000/author/${author}`);

    // Devuelve los libros encontrados
    return res.status(200).json(response.data);

  } catch (error) {
    // Manejo de error
    return res.status(500).json({ message: "Error retrieving books by author" });
  }
});


// 📖 Obtener libros por título
public_users.get('/title/:title', async function (req, res) {

  // Extrae el título desde la URL
  const title = req.params.title;

  try {
    // Hace la solicitud al endpoint con el título
    const response = await axios.get(`http://localhost:5000/title/${title}`);

    // Devuelve los libros encontrados
    return res.status(200).json(response.data);

  } catch (error) {
    // Manejo de errores
    return res.status(500).json({ message: "Error retrieving books by title" });
  }
});


// ⭐ Obtener reseñas de un libro por ISBN
public_users.get('/review/:isbn', function (req, res) {

  // Extrae el ISBN
  const isbn = req.params.isbn;

  // Accede directamente al objeto de libros y retorna las reseñas
  return res.status(200).json(books[isbn].reviews);
});


// Exporta el router para usarlo en la app principal
module.exports.general = public_users;