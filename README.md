Practice-ProjectBookshop Backend API
Descripción

Este proyecto es un backend en Node.js para una tienda de libros. Permite:

Registrar usuarios.

Autenticar usuarios registrados con login.

Consultar libros por ISBN, autor o título.

Añadir reseñas a los libros (usuarios autenticados).

Consultar reseñas de los libros.

El proyecto usa Express, JWT para autenticación y express-session para manejar sesiones.

Instalación

Clona el repositorio:

git clone <URL_DEL_REPOSITORIO>
cd FINAL_PROJECT

Instala las dependencias:

npm install

Ejecución

Ejecuta el servidor en localhost:5000:

npm start

El servidor levantará la aplicación y podrás acceder a los endpoints disponibles.

Endpoints
Rutas públicas

GET /
Devuelve la lista de todos los libros disponibles.

GET /isbn/:isbn
Devuelve los detalles del libro según su ISBN.

GET /author/:author
Devuelve los libros filtrados por autor.

GET /title/:title
Devuelve los libros filtrados por título.

GET /review/:isbn
Devuelve las reseñas de un libro según su ISBN.

POST /register
Registra un nuevo usuario.
Body esperado:

{
  "username": "nombreUsuario",
  "password": "contraseña"
}

Rutas privadas (usuarios registrados)

POST /customer/login
Permite a un usuario registrado iniciar sesión.
Body esperado:

{
  "username": "nombreUsuario",
  "password": "contraseña"
}

Permite a un usuario autenticado añadir o actualizar la reseña de un libro.
Body esperado:

{
  "review": "Texto de la reseña"
}

⚠️ Nota: Los endpoints privados requieren autenticación con sesión.

Estructura del proyecto
FINAL_PROJECT/
│
├── router/
│   ├── auth_users.js   # Rutas y funciones para usuarios registrados
│   ├── booksdb.js      # Base de datos simulada de libros
│   └── general.js      # Rutas públicas para consultar libros
│
├── node_modules/       # Dependencias instaladas
├── .gitignore          # Ignora node_modules
├── index.js            # Archivo principal del servidor
├── package.json        # Dependencias y scripts
└── README.md           # Documentación del proyecto

Dependencias principales

express – Framework para Node.js.

axios – Para realizar peticiones HTTP (se usa en algunas rutas).

express-session – Manejo de sesiones de usuarios.

jsonwebtoken – Autenticación con tokens JWT.

nodemon – Reinicio automático del servidor durante desarrollo.

Cómo contribuir

Clona el repositorio.

Crea una nueva rama: git checkout -b feature/nueva-funcionalidad

Realiza tus cambios y prueba localmente.

Haz commit de tus cambios: git commit -m "Descripción de los cambios"

Haz push de tu rama: git push origin feature/nueva-funcionalidad

Abre un Pull Request para revisión.

Autor

Diego Andrés Cruz – https://www.linkedin.com/in/diego-andr%C3%A9s-cruz-pach%C3%B3n-1a90101a6/