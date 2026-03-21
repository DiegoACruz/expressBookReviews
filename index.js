// Importamos express
const express = require('express');

// Importamos JWT
const jwt = require('jsonwebtoken');

// Importamos session
const session = require('express-session');

// Importamos rutas
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

// Creamos app
const app = express();

// Middleware para JSON
app.use(express.json());

// Configuramos sesión
app.use("/customer", session({
  secret: "fingerprint_customer", // clave de sesión
  resave: true,
  saveUninitialized: true
}));

// Middleware de autenticación
app.use("/customer/auth/*", function auth(req,res,next){

  if (req.session.authorization) {

    const token = req.session.authorization.accessToken;

    jwt.verify(token, "access", (err, decoded) => {

      if (err) {
        return res.status(403).json({ message: "Invalid Token" });
      }

      req.user = decoded; // guardamos usuario
      next(); // continúa

    });

  } else {
    return res.status(401).json({ message: "User not logged in" });
  }

});

// Definimos rutas
app.use("/customer", customer_routes);
app.use("/", genl_routes);

// Puerto
const PORT = 5000;

// Iniciamos servidor
app.listen(PORT, () => console.log("Server is running on port " + PORT));
