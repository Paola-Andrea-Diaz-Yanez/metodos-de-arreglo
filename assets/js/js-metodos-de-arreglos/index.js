let tareas = [
    { id: 16, descripcion: "Hacer mercado", completado: true },
    { id: 60, descripcion: "Estudiar para la prueba", completado: false },
    { id: 24, descripcion: "Sacar a pasear a Tobby", completado: false }
];

function render() {
    const tabla = document.getElementById("tablaTareas");
    tabla.innerHTML = "";

    tareas.forEach((tarea, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${tarea.id}</td>
            <td class="${tarea.completado ? "done" : ""}">
                ${tarea.descripcion}
                <br>
                <small>${tarea.completado ? "Realizada" : "No realizada"}</small>
            </td>
            <td><input type="checkbox" ${tarea.completado ? "checked" : ""} onclick="cambiarEstado(${index})"></td>
            <td><span class="delete-btn" onclick="eliminarTarea(${index})">✖</span></td>
        `;

        tabla.appendChild(row);
    });

    actualizarResumen();
}

function agregarTarea() {
    const input = document.getElementById("nuevaTarea");
    if (!input.value.trim()) return;

    tareas.push({
        id: Math.floor(Math.random() * 999),
        descripcion: input.value,
        completado: false
    });

    input.value = "";
    render();
}

function eliminarTarea(index) {
    tareas.splice(index, 1);
    render();
}

function cambiarEstado(index) {
    tareas[index].completado = !tareas[index].completado;
    render();
}

function actualizarResumen() {
    document.getElementById("total").textContent = tareas.length;
    document.getElementById("realizadas").textContent = tareas.filter(t => t.completado).length;
}

render();
