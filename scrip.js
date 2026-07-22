function calcular() {
    let modelo = document.getElementById("modelo").value;
    let precio = parseFloat(document.getElementById("precio").value);
    let cantidad = parseInt(document.getElementById("cantidad").value);

    if (isNaN(precio) || isNaN(cantidad)) {
        document.getElementById("resultado").innerHTML =
            "Ingrese datos válidos.";
        return;
    }

    let total = precio * cantidad;

    document.getElementById("resultado").innerHTML =
        "Modelo: " + modelo + "<br>Total: $" + total.toFixed(2);
}
