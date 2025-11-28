const nombreLocalStorageMascotas = "mascotas"
const nombreLocalStoragePropietarios = "propietarios"

function guardarMascota() {

    let listaMascotas = JSON.parse(localStorage.getItem(nombreLocalStorageMascotas) || "[]")

    if (identificacionMascota.value.trim() === "") {
        alert("La identificación de la mascota es obligatoria.")
        return
    }

    let regexIdMascota = /^[A-Za-z0-9]+$/;
    if (!regexIdMascota.test(identificacionMascota.value)) {
        alert("La identificación solo puede contener letras y números (sin espacios).")
        return
    }

    let existe = listaMascotas.some(m => m.identificacionMascota === identificacionMascota.value)
    if (existe) {
        alert("Ya existe una mascota con esta identificación.")
        return
    }


    if (nombreMascota.value.trim() === "") {
        alert("El nombre de la mascota es obligatorio.")
        return
    }

    let regexNombreMascota = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/
    if (!regexNombreMascota.test(nombreMascota.value)) {
        alert("El nombre de la mascota solo puede contener letras y espacios.")
        return
    }

    if (fechaNacimientoMascota.value.trim() === "") {
        alert("La fecha de nacimiento es obligatoria.")
        return
    }


    let fechaIngresada = new Date(fechaNacimientoMascota.value)
    let fechaActual = new Date()

    if (fechaIngresada > fechaActual) {
        alert("La fecha de nacimiento no puede ser futura.")
        return
    }


    if (propietarioMascota.value === "" || propietarioMascota.value === null) {
        alert("Debe seleccionar un dueño para la mascota.")
        return
    }


    let listaPropietarios = JSON.parse(localStorage.getItem(nombreLocalStoragePropietarios) || "[]")

    let duenovalido = listaPropietarios.some(
        p => p.identificacion === propietarioMascota.value
    );

    if (!duenovalido) {
        alert("El dueño asignado no está registrado.")
        return
    }

    let mascota = new Mascota(
        identificacionMascota.value,
        nombreMascota.value,
        tipoMascota.value,
        fechaNacimientoMascota.value,
        propietarioMascota.value   
    )

    listaMascotas.push(mascota)
    localStorage.setItem(nombreLocalStorageMascotas, JSON.stringify(listaMascotas))

    limpiarFormularioMascotas()
    alert("Mascota registrada correctamente")
}


function actualizarMascota() {

    let listaMascotas = JSON.parse(localStorage.getItem(nombreLocalStorageMascotas) || "[]")

    let indice = listaMascotas.findIndex(
        m => m.identificacionMascota === identificacionMascota.value
    )

    if (indice >= 0) {

          let regexNombreMascota = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (!regexNombreMascota.test(nombreMascota.value)) {
        alert("El nombre de la mascota solo puede contener letras y espacios.")
        return
    }
    
        listaMascotas[indice].nombreMascota = nombreMascota.value
        listaMascotas[indice].tipoMascota = tipoMascota.value
        listaMascotas[indice].fechaNacimiento = fechaNacimientoMascota.value
        listaMascotas[indice].identificacionPropietario = propietarioMascota.value

        localStorage.setItem(nombreLocalStorageMascotas, JSON.stringify(listaMascotas))
        alert("Mascota actualizada correctamente")

    } else {
        alert("Mascota no encontrada")
    }
    limpiarFormularioMascotas()
}

function eliminarMascota() {

    let listaMascotas = JSON.parse(localStorage.getItem(nombreLocalStorageMascotas) || "[]")

    let indice = listaMascotas.findIndex(
        m => m.identificacionMascota === identificacionMascota.value
    );

    if (indice >= 0) {
        listaMascotas.splice(indice, 1)
        localStorage.setItem(nombreLocalStorageMascotas, JSON.stringify(listaMascotas))
        alert("Mascota eliminada correctamente")
    } else {
        alert("Mascota no encontrada")
    }

    limpiarFormularioMascotas()
}


function consultarMascota() {

    let listaMascotas = JSON.parse(localStorage.getItem(nombreLocalStorageMascotas) || "[]")

    let mascota = listaMascotas.find(
        m => m.identificacionMascota === identificacionMascota.value
    );

    if (mascota) {

        nombreMascota.value = mascota.nombreMascota
        tipoMascota.value = mascota.tipoMascota
        fechaNacimientoMascota.value = mascota.fechaNacimiento
        propietarioMascota.value = mascota.identificacionPropietario

    } else {
        alert("Mascota no encontrada")
    }
}

window.onload = function () {
    let listaPropietarios = JSON.parse(localStorage.getItem(nombreLocalStoragePropietarios) || "[]")

    propietarioMascota.innerHTML = ""

    let opcionInicial = document.createElement("option")
    opcionInicial.value = ""
    opcionInicial.textContent = "Seleccione un propietario"
    propietarioMascota.appendChild(opcionInicial)

    listaPropietarios.forEach(p => {
        let opcion = document.createElement("option")
        opcion.value = p.identificacion
        opcion.textContent = p.nombre
        propietarioMascota.appendChild(opcion)
    })

}

function limpiarFormularioMascotas() {
    identificacionMascota.value = ""
    nombreMascota.value = ""
    tipoMascota.selectedIndex = 0;
    fechaNacimientoMascota.value = ""
    propietarioMascota.selectedIndex = 0;
}

console.table(JSON.parse(localStorage.getItem(nombreLocalStorageMascotas)))

