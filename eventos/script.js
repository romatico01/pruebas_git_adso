
// ==========================================
// EVENTOS DEL MOUSE
// ==========================================

// Seleccionar botón click
let btnClick = document.getElementById("btnClick");


// Evento click
btnClick.addEventListener("click", function () {

    console.log("Hiciste click");

});




// Seleccionar botón doble click
let btnDoble = document.getElementById("btnDoble");


// Evento doble click
btnDoble.addEventListener("dblclick", function () {

    console.log("Hiciste doble click");

});




// Seleccionar caja
let cajaMouse = document.getElementById("cajaMouse");


// mouseover
cajaMouse.addEventListener("mouseover", function () {

    console.log("Mouse encima");

});


// mouseout
cajaMouse.addEventListener("mouseout", function () {

    console.log("Mouse salió");

});


// mousemove
cajaMouse.addEventListener("mousemove", function () {

    console.log("Mouse moviéndose");

});


// mousedown
cajaMouse.addEventListener("mousedown", function () {

    console.log("Presionaste el mouse");

});


// mouseup
cajaMouse.addEventListener("mouseup", function () {

    console.log("Soltaste el mouse");

});


// contextmenu
cajaMouse.addEventListener("contextmenu", function (e) {

    // Evita abrir menú clic derecho
    e.preventDefault();

    console.log("Click derecho");

});






// ==========================================
// EVENTOS TECLADO
// ==========================================

// Seleccionar input
let inputTeclado = document.getElementById("inputTeclado");


// keydown
inputTeclado.addEventListener("keydown", function () {

    console.log("Tecla presionada");

});


// keyup
inputTeclado.addEventListener("keyup", function () {

    console.log("Tecla soltada");

});






// ==========================================
// EVENTOS FORMULARIO
// ==========================================

// Seleccionar input nombre
let nombre = document.getElementById("nombre");


// input
nombre.addEventListener("input", function () {

    console.log("Escribiendo...");

});


// focus
nombre.addEventListener("focus", function () {

    console.log("Input seleccionado");

});


// blur
nombre.addEventListener("blur", function () {

    console.log("Saliste del input");

});






// Seleccionar select
let ciudad = document.getElementById("ciudad");


// change
ciudad.addEventListener("change", function () {

    console.log("Ciudad cambiada");

});






// Seleccionar formulario
let formulario = document.getElementById("formulario");


// submit
formulario.addEventListener("submit", function (e) {

    // Evita recargar página
    e.preventDefault();

    console.log("Formulario enviado");

});






// ==========================================
// EVENTOS WINDOW / DOCUMENT
// ==========================================


// load
window.addEventListener("load", function () {

    console.log("Página completamente cargada");

});




// DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("DOM cargado");

});




// resize
window.addEventListener("resize", function () {

    console.log("Cambiaste el tamaño");

});




// scroll
window.addEventListener("scroll", function () {

    console.log("Haciendo scroll");

});




// beforeunload
window.addEventListener("beforeunload", function () {

    console.log("Vas a salir");

});




// unload
window.addEventListener("unload", function () {

    console.log("Página cerrada");

});