let arreglo =[];
let frmregistro = document.getElementById('frmregistro');
frmregistro.addEventListener('submit',(e) => {
    e.preventDefault(); // previene el reenvio del formulario
    console.log(e.target);
    let nombre = document.getElementById('nombre');
    let apellido = document.getElementById('apellido');
    let formularioData={
        nombre: nombre.value,
        apellido: apellido.value,
    };
    console.log(formularioData);
});

/* validar que los datos esten llenos de un input

*/

nombre.addEventListener('blur',() =>{
    

     if(nombre.value =='call'){
         alert('debe llenar el campo!');
     }
});

// evento sobre la ventana
// cuando cambiamos la dimension de la ventana
window.addEventListener("resize", () => {
    console.log("redimensiono la ventana ");
    console.log("eje X:" + outerHeight, "eje Y" + outerWidth)
});

let contenido = document.getElementById("contenido");
contenido.innerHTML = 'esto es un texto un texto esto es un text'