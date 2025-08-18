/**
 * Archivo que maneja la lógica de la página principal
 * 
 * @author Sebastián Gallegos Frías
 */

/**
 * Función asíncrona para obtener libros de Open Library por autor,
 * retorna las 10 primeras coincidencias.
 * 
 * @param {string} nombreAutor Nombre del autor a buscar
 * @returns Promesa que resuelve con array de libros
 */
async function getLibros(nombreAutor) {
  let libros = [];

  try {

    const response = await fetch(`https://openlibrary.org/search.json?author=${nombreAutor}`);
    const data = await response.json();

    for (let i = 0; i < 10; i++) {
      const libro = {
        title: data.docs[i].title,
        author: data.docs[i].author_name ? data.docs[i].author_name[0] : "Autor desconocido",
        year: data.docs[i].first_publish_year || "Año desconocido",
      };

      libros.push(libro);
    }

    return libros;
  } catch (error) {
    console.error("Error al obtener datos:", error);
  }
}

const btnBuscar = document.getElementById("buscar");
const inputAutor = document.getElementById("autor");
let listaLibros = [];

// al hacer click en el botón de buscar
btnBuscar.addEventListener("click", (e) => {
  // evitar que se recargue la página
  e.preventDefault();

  const cards = document.getElementById("cards-libros");
  const autor = inputAutor.value.trim();
  inputAutor.value = ""; // Se limpia el input

  // en caso de que ya hayan resultados, se limpian
  while (cards.firstChild) {
    cards.removeChild(cards.firstChild);
  }

  // se muestra un mensaje de carga
  const msgCargandoLibros = document.createElement("p");
  msgCargandoLibros.textContent = "Cargando resultados...";
  cards.appendChild(msgCargandoLibros);

  // se obtienen los libros del autor ingresado
  getLibros(autor)
    .then((libros) => {
      listaLibros = libros;

      // se elimina el mensaje de carga
      while (cards.firstChild) {
        cards.removeChild(cards.firstChild);
      }

      // y finalmente por cada libro
      // se crea su card correspondiente con cada uno de sus datos
      // se evitó el uso de innerHTML por seguridad
      listaLibros.forEach((libro) => {
        const card = document.createElement("div");
        card.className = "card w-50 mx-auto mb-3";
        const cardBody = document.createElement("div");
        cardBody.className = "card-body text-start";
        const cardTitle = document.createElement("h5");
        cardTitle.className = "card-title fw-bold";
        cardTitle.textContent = libro.title;
        const cardText = document.createElement("p");
        cardText.className = "card-text";
        cardText.textContent = `${libro.author} - ${libro.year}`;
        cardBody.appendChild(cardTitle);
        cardBody.appendChild(cardText);
        card.appendChild(cardBody);
        cards.appendChild(card);
      });
    })
    .catch((error) => {
      console.error("Error al obtener libros:", error);
      mostrarError("No se encontraron libros para ese autor.");
    });
});

/**
 * Función para mostrar un mensaje de error en la página
 * 
 * @param {string} mensaje Mensaje de error a mostrar
 */
function mostrarError(mensaje) {
  const errorDiv = document.getElementById('error-msg');
  // mostrar error con settimeout para que sea eliminado después de 3 segundos
  errorDiv.textContent = mensaje;
  setTimeout(() => {
    errorDiv.textContent = '';
  }, 3000);
};