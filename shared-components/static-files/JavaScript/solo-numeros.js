// Este script debe ser ejecutado al cargar la página
$(function() {
    $(".solo-numeros").on("keypress", function(e) {
        var keyCode = e.which ? e.which : e.keyCode;
        // Si la tecla NO es un número (48-57)
        if (!(keyCode >= 48 && keyCode <= 57)) {
            e.preventDefault(); // Evita que se escriba el carácter
            // alert("Por favor, ingrese solo números."); // Mensaje de error
        }
    });
});