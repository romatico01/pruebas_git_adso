// se crea el arreglo
const inventario = [
{
    id:1,
    nombre: "laptop pro",
    categotia:"electronica",
    precio: 1200,
    stock: 8,
    valoraciones:[5,4,4.5],
},

{
    id:2,
    nombre: "teclado mecanico",
    categotia:"perifericos",
    precio: 150,
    stock: 0,
    valoraciones:[4,4,3.5],
},
{
    id:3,
    nombre: "monitor 4K",
    categotia:"electronica",
    precio: 450,
    stock: 3,
    valoraciones:[4.8,4.9],
},

{
    id:4,
    nombre: "raton gaming",
    categotia:"perifericos",
    precio: 80,
    stock: 15,
    valoraciones:[4.5,4.2,4.7],
},
{
    id:5,
    nombre: "silla ergonomica",
    categotia:"muebles",
    precio: 250,
    stock: 5,
    valoraciones:[4,3,4.2],
}
];

// punto 1
    // function recibirId(id)
    // {
    //     const producto = inventario.find(inventario => inventario.id === id)
    //     if(producto)
    //     {
    //        return producto;
    //     }
    //     else
    //     {
    //         return "producto no encontrado";
    //     }
    // }
    // console.log(recibirId(6));


// punto 2
// function sumarPrecios(precio)
// {
//     return producto = inventario.some(inventario => inventario.precio > 1000);
// }
// console.log(sumarPrecios());

// punto 3
// function valoracion(valoraciones)
// {
//     return producto = inventario.every(inventario => inventario.valoraciones.length > 0);
// }
// console.log(valoracion());

// punto 4
// function cadenaTexto(texto)
// {
//     return producto = inventario.filter(inventario => inventario.nombre.toLowerCase).includes(texto.toLowerCase)
// }
// console.log(cadenaTexto("gaming"));

//punto 5
// function primerproducto()
// {
//     return inventario.find(producto => {const promedio = producto.valoraciones.reduce((acumulador,valor)=>acumulador+valor,0)/producto.valoraciones.length;
//         return promedio > 4.5;
//     });
// }
// console.log(primerproducto());

// punto 6
// function coincidencia(busqueda) {
//   const coincidencias = inventario.filter((produdto) =>
//     produdto.nombre.toLocaleLowerCase().includes(busqueda)
//   )
//   return coincidencias
// }
// console.log(coincidencia('pro')) 

// punto 7
// function promedio(arr) {
//   let suma = arr.reduce((total, num) => total + num, 0)
//   return (suma = suma / arr.length)
// }
// function primerPromedio() {
//   return inventario.find((producto) => promedio(producto.valoraciones) > 4.5)
// }
// console.log(primerPromedio())
// /* listaTareas = listaTareas.map((tarea) => {
//     if (tarea.id == codigo) { */
// function upperCase() {
//   const nuevoInventario = inventario.map((producto) =>
//     producto.nombre.toLocaleUpperCase()
//   )
//   return nuevoInventario
// }
// console.log(upperCase())

// function categoriasA() {
//   const categorias = inventario.reduce(acumulador)
//   return categorias
// }
// console.log(categoriasA())