const inventarioLibros = [
    { titulo: "cien años de soledad", autor: "gabriel garcia marques", disponible: true},
    { titulo: "don quijote de la mancha", autor: "miguel de cervantes", disponible: true},
    { titulo: "romeo y julieta", autor: " William Shakespeare", disponible: false},
]

inventarioLibros.push({
    titulo: "frankenstein",
    autor: "Mary Shelley",
    disponible: true
});

const librosDisponibles = inventarioLibros.filter((libro) => libro.disponible === true) 

console.log(librosDisponibles);

const [primerlibro] =librosDisponibles
const { titulo, autor } = primerlibro;

console.log(`Te recomendamos "${titulo}" de ${autor}.`);