let paises = JSON.parse(localStorage.getItem("paises")) || [];

document.getElementById("guardar").onclick = function() {

    let nombre = document.getElementById("nombre").value;
    let capital = document.getElementById("capital").value;
    let continente = document.getElementById("continente").value;
    let idioma = document.getElementById("idioma").value;
    let bandera = document.getElementById("bandera").value;

    let existe = false;

    for (let i = 0; i < paises.length; i++) {
        if (paises[i].nombre.toLowerCase() == nombre.toLowerCase()) {
            existe = true;
        }
    }

    if (existe == true) {

        alert("Este país ya está guardado");

    } else {

        let pais = {
            nombre: nombre,
            capital: capital,
            continente: continente,
            idioma: idioma,
            bandera: bandera
        };

        paises.push(pais);

        localStorage.setItem("paises", JSON.stringify(paises));

        alert("País guardado correctamente");
    }
};


document.getElementById("ver").onclick = function() {

    let datos = JSON.parse(localStorage.getItem("paises")) || [];

    let contenedor = document.getElementById("contenedor");

    contenedor.innerHTML = "";

    for (let i = 0; i < datos.length; i++) {

        let tarjeta = document.createElement("div");

        tarjeta.innerHTML =
            "<h2>" + datos[i].nombre + "</h2>" +
            "<img src='" + datos[i].bandera + "' width='200'>" +
            "<p>Capital: " + datos[i].capital + "</p>" +
            "<p>Continente: " + datos[i].continente + "</p>" +
            "<p>Idioma: " + datos[i].idioma + "</p>" +
            "<hr>";

        contenedor.appendChild(tarjeta);
    }
};