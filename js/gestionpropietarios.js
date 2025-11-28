const almacenamientoPropietarios = "propietarios"

function guardarPropietario() {
    let lista = JSON.parse(localStorage.getItem(almacenamientoPropietarios) || "[]")


    let existe = lista.some(p => p.identificacion === identificacionPropietario.value);



    let regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (!regexNombre.test(nombrePropietario.value)) {
        alert("El nombre solo puede contener letras y espacios.")
        return;
    }


    if (correoPropietario.value.trim() === "") {
        alert("El correo es obligatorio.");
        return;
    }

    let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correoPropietario.value)) {
        alert("El formato del correo no es válido.")
        return;
    }

    let regexTelefono = /^[0-9]+$/;
    if (!regexTelefono.test(telefonoPropietario.value)) {
        alert("El teléfono solo puede contener números.")
        return;
    }

    if (telefonoPropietario.value.length < 8 || telefonoPropietario.value.length > 15) {
        alert("El teléfono debe tener entre 8 y 15 dígitos.")
        return;
    }


    if (existe) {
        alert("Ya existe un propietario con esta identificacion.")
        return
    }

    let propietario = {
        identificacion: identificacionPropietario.value,
        nombre: nombrePropietario.value,
        correo: correoPropietario.value,
        telefono: telefonoPropietario.value,
        direccion: direccionPropietario.value
    };

    lista.push(propietario)
    localStorage.setItem(almacenamientoPropietarios, JSON.stringify(lista))

    limpiarFormularioPropietario()

    alert("Propietario guardado correctamente")
}

function consultarPropietario() {
    let lista = JSON.parse(localStorage.getItem(almacenamientoPropietarios) || "[]")

    let encontrado = lista.find(p => p.identificacion === identificacionPropietario.value)

    if (encontrado) {
        nombrePropietario.value = encontrado.nombre
        correoPropietario.value = encontrado.correo
        telefonoPropietario.value = encontrado.telefono
        direccionPropietario.value = encontrado.direccion
    }
    else {
        alert("Dueño no existe")
    }

}

function actualizarPropietario() {
    let lista = JSON.parse(localStorage.getItem(almacenamientoPropietarios) || "[]")

    let indice = lista.findIndex(p => p.identificacion === identificacionPropietario.value)

    if (indice >= 0) {

        let regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
        if (!regexNombre.test(nombrePropietario.value)) {
            alert("El nombre solo puede contener letras y espacios.");
            return;
        }

        let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correoPropietario.value)) {
            alert("El formato del correo no es válido.")
            return;
        }
        if (telefonoPropietario.value.length < 8 || telefonoPropietario.value.length > 15) {
            alert("El teléfono debe tener entre 8 y 15 dígitos.")
            return;
        }

        lista[indice].nombre = nombrePropietario.value
        lista[indice].correo = correoPropietario.value
        lista[indice].telefono = telefonoPropietario.value
        lista[indice].direccion = direccionPropietario.value

        localStorage.setItem(almacenamientoPropietarios, JSON.stringify(lista))
        limpiarFormularioPropietario()
        alert("Propietario actualizado")
    }

}

function eliminarPropietario() {
    let lista = JSON.parse(localStorage.getItem(almacenamientoPropietarios) || "[]")

    let indice = lista.findIndex(p => p.identificacion === identificacionPropietario.value)

    if (indice >= 0) {
        lista.splice(indice, 1)
        localStorage.setItem(almacenamientoPropietarios, JSON.stringify(lista))
        limpiarFormularioPropietario()
        alert("Propietario eliminado")
    }
}

function limpiarFormularioPropietario() {
    identificacionPropietario.value = "";
    nombrePropietario.value = "";
    correoPropietario.value = "";
    telefonoPropietario.value = "";
    direccionPropietario.value = "";
}

console.table(JSON.parse(localStorage.getItem(almacenamientoPropietarios)))

