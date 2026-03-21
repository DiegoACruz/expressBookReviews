// Creamos un objeto que simula una base de datos de libros
let books = {
  1: {"author": "Chinua Achebe","title": "Things Fall Apart", "reviews": {} }, // Libro 1
  2: {"author": "Hans Christian Andersen","title": "Fairy tales", "reviews": {} }, // Libro 2
  3: {"author": "Dante Alighieri","title": "The Divine Comedy", "reviews": {} }, // Libro 3
  4: {"author": "Unknown","title": "The Epic Of Gilgamesh", "reviews": {} }, // Libro 4
  5: {"author": "Unknown","title": "The Book Of Job", "reviews": {} }, // Libro 5
  6: {"author": "Unknown","title": "One Thousand and One Nights", "reviews": {} }, // Libro 6
  7: {"author": "Unknown","title": "Njál's Saga", "reviews": {} }, // Libro 7
  8: {"author": "Jane Austen","title": "Pride and Prejudice", "reviews": {} }, // Libro 8
  9: {"author": "Honoré de Balzac","title": "Le Père Goriot", "reviews": {} }, // Libro 9
  10: {"author": "Samuel Beckett","title": "Molloy, Malone Dies, The Unnamable, the trilogy", "reviews": {} } // Libro 10
}

// Exportamos los libros para poder usarlos en otros archivos
module.exports = books;