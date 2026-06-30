let listaTareas = [
  {
    id: 1,
    titulo: "Aprender JavaScript",
    prioridad: "Alta",
    completada: false,
  },
];

let tabla_tareas = document.getElementById("tabla_tareas");

function listarTareas() {
  tabla_tareas.innerHTML = "";

  listaTareas.forEach((tarea) => {

    let estado = tarea.completada
      ? '<span class="badge bg-primary">Completada</span>'
      : '<span class="badge bg-warning">Pendiente</span>';

    let fila = `
      <tr>
        <td>${tarea.id}</td>
        <td>${tarea.titulo}</td>
        <td>${tarea.prioridad}</td>
        <td>${estado}</td>
      </tr>
    `;

    tabla_tareas.innerHTML += fila;
  });
}

function agregarTarea() {

  let numero_tarea = document.getElementById("numero_tarea").value;
  let titulo_tarea = document.getElementById("titulo_tarea").value;
  let prioridad_tarea = document.getElementById("prioridad_tarea").value;

  listaTareas = [
    ...listaTareas,
    {
      id: numero_tarea,
      titulo: titulo_tarea,
      prioridad: prioridad_tarea,
      completada: false,
    },
  ];

  listarTareas();
}

function completarTarea() {
  let codigo = document.getElementById("codigo_tarea").value;
  /*inmutabilidad al 100*/

  listaTareas = listaTareas.map((tarea) => {
    if (tarea.id == codigo) {
      return { ...tarea, completada: true };
    }
    return tarea;
  });
  listarTareas();
}

function cambiarPrioridad() {
  let codigo = document.getElementById("codigo_tarea").value;
  let nuevaPrioridad = document.getElementById("nueva_prioridad").value;
  /* clonamos objeto pra aplicar la inmutabilidad*/
  listaTareas = listaTareas.map((tarea) => {
    if (tarea.id == codigo) {
      return { ...tarea, prioridad: nuevaPrioridad };
    }
    return tarea;
  });
  listarTareas();
}

function filtrarPendientes() {
  /* clonamos el obejto*/
  listaTareas = listaTareas.filter((tarea) => tarea.completada == false);
  listarTareas();
}

function filtrarPrioridad(tarea, prioridad) {
  
let prioridad = document.getElementById("prioridad").value

    return prioridad.filter(function (tarea) {
        return tarea.prioridad == prioridad;
    });

}

listarTareas();
















































listarTareas();












