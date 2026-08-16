let departamentos = JSON.parse(localStorage.getItem("departamentos")) || [];


document.getElementById("guardar").onclick = function() {

    let nombre = document.getElementById("nombre").value;
    let responsable = document.getElementById("responsable").value;
    let empleados = document.getElementById("empleados").value;
    let ubicacion = document.getElementById("ubicacion").value;
    let imagen = document.getElementById("imagen").value;

    let departamento = {
        nombre: nombre,
        responsable: responsable,
        empleados: empleados,
        ubicacion: ubicacion,
        imagen: imagen
    };

    departamentos.push(departamento);

    localStorage.setItem(
        "departamentos",
        JSON.stringify(departamentos)
    );

    alert("Departamento guardado correctamente");

    document.getElementById("nombre").value = "";
    document.getElementById("responsable").value = "";
    document.getElementById("empleados").value = "";
    document.getElementById("ubicacion").value = "";
    document.getElementById("imagen").value = "";
};


document.getElementById("ver").onclick = function() {

    let datos = JSON.parse(localStorage.getItem("departamentos")) || [];

    let contenedor = document.getElementById("contenedor");

    contenedor.innerHTML = "";

    let tabla = document.createElement("table");

    tabla.border = "1";

    let filaTitulos = document.createElement("tr");

    filaTitulos.innerHTML =
        "<th>Nombre</th>" +
        "<th>Responsable</th>" +
        "<th>Empleados</th>" +
        "<th>Ubicación</th>" +
        "<th>Imagen</th>";

    tabla.appendChild(filaTitulos);


    for (let i = 0; i < datos.length; i++) {

        let fila = document.createElement("tr");

        fila.innerHTML =
            "<td>" + datos[i].nombre + "</td>" +
            "<td>" + datos[i].responsable + "</td>" +
            "<td>" + datos[i].empleados + "</td>" +
            "<td>" + datos[i].ubicacion + "</td>" +
            "<td><img src='" + datos[i].imagen + "' width='100'></td>";

        tabla.appendChild(fila);
    }

    contenedor.appendChild(tabla);
};