let animales = JSON.parse(localStorage.getItem("animales")) || [];


document.getElementById("guardar").onclick = function() {

    let nombre = document.getElementById("nombre").value;
    let especie = document.getElementById("especie").value;
    let edad = document.getElementById("edad").value;
    let habitat = document.getElementById("habitat").value;
    let imagen = document.getElementById("imagen").value;

    let animal = {
        nombre: nombre,
        especie: especie,
        edad: edad,
        habitat: habitat,
        imagen: imagen
    };

    animales.push(animal);

    localStorage.setItem(
        "animales",
        JSON.stringify(animales)
    );

    alert("Animal guardado correctamente");

    document.getElementById("nombre").value = "";
    document.getElementById("especie").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("habitat").value = "";
    document.getElementById("imagen").value = "";
};


document.getElementById("ver").onclick = function() {

    let datos = JSON.parse(localStorage.getItem("animales")) || [];

    let contenedor = document.getElementById("contenedor");

    contenedor.innerHTML = "";


    for (let i = 0; i < datos.length; i++) {

        let tarjeta = document.createElement("div");

        tarjeta.innerHTML =
            "<h2>" + datos[i].nombre + "</h2>" +
            "<img src='" + datos[i].imagen + "' width='200'>" +
            "<p>Especie: " + datos[i].especie + "</p>" +
            "<p>Edad: " + datos[i].edad + "</p>" +
            "<p>Hábitat: " + datos[i].habitat + "</p>" +
            "<hr>";

        contenedor.appendChild(tarjeta);
    }
};