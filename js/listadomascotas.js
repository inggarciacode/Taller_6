const storageMascotas = "mascotas"
const storagePropietarios = "propietarios"

window.onload = function () {

    let cuerpoTabla = document.getElementById("tablaMascotas")

    let mascotas = JSON.parse(localStorage.getItem(storageMascotas) || "[]")
    let propietarios = JSON.parse(localStorage.getItem(storagePropietarios) || "[]")

    cuerpoTabla.innerHTML = ""

    mascotas.forEach(mascota => {

        let propietario = propietarios.find(
            p => p.identificacion === mascota.identificacionPropietario
        )

        let fila = document.createElement("tr")

        let celdaPropietario = document.createElement("td")
        celdaPropietario.textContent = propietario ? propietario.nombre : "Desconocido"

        let celdaNombreMascota = document.createElement("td")
        celdaNombreMascota.textContent = mascota.nombreMascota

        let celdaTipo = document.createElement("td")
        celdaTipo.textContent = mascota.tipoMascota

        let celdaFecha = document.createElement("td")
        celdaFecha.textContent = mascota.fechaNacimiento

        fila.appendChild(celdaPropietario)
        fila.appendChild(celdaNombreMascota)
        fila.appendChild(celdaTipo)
        fila.appendChild(celdaFecha)

        cuerpoTabla.appendChild(fila)
    })

}



