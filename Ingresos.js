let servicios = JSON.parse(localStorage.getItem("historialBW")) || [];

function obtenerHoraActual() {
    return new Date().toLocaleTimeString("es-MX", {
        hour: "numeric",
        minute: "2-digit"
    });
}

function actualizarPantalla() {
    const historial = document.getElementById("historial-servicios");
    const tituloHistorial = document.getElementById("titulo-historial");
    historial.innerHTML = "";
    let totalDia = 0;

    servicios.forEach((item, index) => {
        totalDia += item.precio;
        const horaTexto = item.hora ? item.hora : "";

        const li = document.createElement("li");
        li.innerHTML = `
            <div class="info-servicio">
                <span>${item.nombre} - $${item.precio}</span>
                <span class="hora-servicio">${horaTexto}</span>
            </div>
            <button class="btn-eliminar" onclick="eliminarServicio(${index})">X</button>
        `;
        historial.appendChild(li);
    });

    tituloHistorial.innerText = `Historial de Servicios (${servicios.length}):`;
    document.getElementById("total-dia").innerText = `Total del día: $${totalDia}`;
}

function guardarDatos() {
    localStorage.setItem("historialBW", JSON.stringify(servicios));
}

function agregarServicio(nombre, precio) {
    servicios.push({
        nombre: nombre,
        precio: precio,
        hora: obtenerHoraActual()
    });
    guardarDatos();
    actualizarPantalla();
}

function agregarExtra(tipo) {
    const input = document.getElementById("monto-extra");
    const monto = parseFloat(input.value);

    if (isNaN(monto) || monto <= 0) {
        alert("Escribe un monto válido primero.");
        return;
    }

    servicios.push({
        nombre: tipo,
        precio: monto,
        hora: obtenerHoraActual()
    });
    input.value = "";
    guardarDatos();
    actualizarPantalla();
}

function eliminarServicio(index) {
    servicios.splice(index, 1);
    guardarDatos();
    actualizarPantalla();
}

function copiarReporteWhatsApp() {
    if (servicios.length === 0) {
        alert("No hay servicios registrados para reportar.");
        return;
    }

    const fechaHoy = new Date().toLocaleDateString("es-MX");
    let totalDia = 0;
    let texto = `*Barbería Black & White*\n`;
    texto += `Fecha: ${fechaHoy}\n`;
    texto += `------------------------\n`;

    servicios.forEach((item) => {
        totalDia += item.precio;
        const hora = item.hora ? ` (${item.hora})` : "";
        texto += `• ${item.nombre}: $${item.precio}${hora}\n`;
    });

    texto += `------------------------\n`;
    texto += `Servicios: ${servicios.length}\n`;
    texto += `*Total del día: $${totalDia}*`;

    navigator.clipboard.writeText(texto).then(() => {
        alert("¡Reporte copiado! Ya puedes pegarlo en tu WhatsApp.");
    }).catch(() => {
        alert("No se pudo copiar automáticamente.");
    });
    const numero = "5218124663320";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank");
}

function reiniciarDia() {
    if (servicios.length === 0) {
        return;
    }

    const confirmar = confirm("¿Seguro que quieres reiniciar el día? Se borrará todo el historial.");
    if (confirmar) {
        servicios = [];
        guardarDatos();
        actualizarPantalla();
    }
}

actualizarPantalla();