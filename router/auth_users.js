// Importamos express para crear rutas
const express = require('express');

// Importamos JWT para autenticación
const jwt = require('jsonwebtoken');

// Importamos la base de datos de libros
let books = require("./booksdb.js");

// Creamos un router para usuarios registrados
const regd_users = express.Router();

// Array donde se almacenan los usuarios registrados
let users = [];

// Función que verifica si el usuario YA existe
const isValid = (username) => {
  return users.some(user => user.username === username); // Retorna true si existe
}

// Función que valida usuario y contraseña
const authenticatedUser = (username, password) => {
  return users.some(user => 
    user.username === username && user.password === password // Verifica coincidencia
  );
}

// Endpoint de login (solo usuarios registrados)
regd_users.post("/login", (req,res) => {

  const { username, password } = req.body; // Extraemos datos del body

  // Validamos que se envíen datos
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  // Validamos credenciales
  if (authenticatedUser(username, password)) {

    // Generamos token JWT
    let accessToken = jwt.sign(
      { username: username }, // payload
      "access", // clave secreta
      { expiresIn: 60 * 60 } // 1 hora
    );

    // Guardamos token en sesión
    req.session.authorization = {
      accessToken,
      username
    };

    return res.status(200).json({ message: "User successfully logged in" });
  }

  return res.status(401).json({ message: "Invalid login" });
});

// Endpoint para agregar/modificar review
regd_users.put("/auth/review/:isbn", (req, res) => {

  const isbn = req.params.isbn; // ISBN del libro
  const review = req.query.review; // Review enviada
  const username = req.session.authorization.username; // Usuario autenticado

  // Verificamos si el libro existe
  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  // Agregamos o actualizamos review
  books[isbn].reviews[username] = review;

  return res.status(200).json({ message: "Review added/updated successfully" });
});

// Exportamos router y funciones
module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;