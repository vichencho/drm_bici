/**
 * Formatea un número o cadena numérica con miles separadores por '.'
 * y decimales separados por ',' (ej: "12658.2" -> "12.658,20").
 */
function formatearMilesYComaDecimal(valor, decimalesMax = 2, rellenarCeros = true) {
    if (valor === null || valor === undefined) return "";

    let texto = String(valor).trim();
    if (!texto || texto === "-") return "";

    // Dejar solo dígitos, puntos, comas y signo menos
    let limpio = texto.replace(/[^0-9.,-]/g, "");
    if (!limpio || limpio === "-") return "";

    const esNegativo = limpio.startsWith("-");
    limpio = limpio.replace(/-/g, "");

    // Determinar el último separador (. o ,) como separador decimal
    const ultimoPunto = limpio.lastIndexOf(".");
    const ultimaComa = limpio.lastIndexOf(",");
    const idxDecimal = Math.max(ultimoPunto, ultimaComa);

    let parteEntera = "";
    let parteDecimal = "";

    if (idxDecimal !== -1) {
        parteEntera = limpio.slice(0, idxDecimal).replace(/[.,]/g, "");
        parteDecimal = limpio.slice(idxDecimal + 1).replace(/[.,]/g, "");
    } else {
        parteEntera = limpio.replace(/[.,]/g, "");
        parteDecimal = "";
    }

    // Evitar enteros vacíos si empieza con separador (ej: ",5" -> "0,5")
    if (!parteEntera) {
        parteEntera = "0";
    } else {
        // Quitar ceros a la izquierda innecesarios conservando al menos un dígito
        parteEntera = parteEntera.replace(/^0+(?=\d)/, "");
    }

    if (typeof decimalesMax === "number" && decimalesMax >= 0) {
        parteDecimal = parteDecimal.slice(0, decimalesMax);
        if (rellenarCeros) {
            parteDecimal = parteDecimal.padEnd(decimalesMax, "0");
        }
    }

    // Formatear miles con punto (ej: 12658 -> 12.658)
    const parteEnteraMiles = parteEntera.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    const prefijoSigno = esNegativo ? "-" : "";

    if (typeof decimalesMax === "number" && decimalesMax === 0) {
        return `${prefijoSigno}${parteEnteraMiles}`;
    }

    if (rellenarCeros || parteDecimal.length > 0) {
        return `${prefijoSigno}${parteEnteraMiles},${parteDecimal}`;
    }

    return `${prefijoSigno}${parteEnteraMiles}`;
}

/**
 * Normaliza en vivo mientras se escribe/pega para que '.' y ',' actúen
 * como coma decimal sin interferir con el cursor.
 */
function normalizarEntradaComaDecimal(elemento, decimalesMax = 2) {
    if (!elemento) return;

    const input = elemento.nodeType ? elemento : document.getElementById(elemento);
    if (!input) return;

    const valorOriginal = input.value;
    if (!valorOriginal) return;

    const posCursor = input.selectionStart ?? valorOriginal.length;

    let limpio = valorOriginal.replace(/[^0-9.,-]/g, "");
    const esNegativo = limpio.startsWith("-");
    limpio = limpio.replace(/-/g, "");
    if (esNegativo) {
        limpio = "-" + limpio;
    }

    const ultimoPunto = limpio.lastIndexOf(".");
    const ultimaComa = limpio.lastIndexOf(",");
    const idxDecimal = Math.max(ultimoPunto, ultimaComa);

    if (idxDecimal !== -1) {
        const parteEnteraRaw = limpio.slice(0, idxDecimal).replace(/[.,]/g, "");
        let parteDecimalRaw = limpio.slice(idxDecimal + 1).replace(/[.,]/g, "");

        if (typeof decimalesMax === "number" && decimalesMax >= 0) {
            parteDecimalRaw = parteDecimalRaw.slice(0, decimalesMax);
        }

        const tieneSeparadorAlFinal = idxDecimal === limpio.length - 1;
        limpio = tieneSeparadorAlFinal
            ? `${parteEnteraRaw || "0"},`
            : `${parteEnteraRaw || "0"},${parteDecimalRaw}`;
    } else {
        limpio = limpio.replace(/[.,]/g, "");
    }

    if (limpio !== valorOriginal) {
        input.value = limpio;
        const delta = limpio.length - valorOriginal.length;
        const nuevaPos = Math.max(0, Math.min(limpio.length, posCursor + delta));
        if (typeof input.setSelectionRange === "function") {
            input.setSelectionRange(nuevaPos, nuevaPos);
        }
    }
}

/**
 * Aplica la normalización en escritura y el formateo de miles ('.') +
 * decimales (',') al perder el foco (blur) sobre uno o varios ítems.
 */
function aplicarComaDecimalAItems(selectoresItems, decimalesMax = 2, rellenarCeros = true) {
    const lista = Array.isArray(selectoresItems) ? selectoresItems : [selectoresItems];

    lista.forEach((sel) => {
        const idLimpio = String(sel).replace(/^#/, "");
        const $el = $("#" + idLimpio);
        if (!$el.length) return;

        $el.off(".comaDecimal");

        // Formateo inicial si el ítem ya trae valor al cargar o refrescar
        if ($el.val()) {
            $el.val(formatearMilesYComaDecimal($el.val(), decimalesMax, rellenarCeros));
        }

        // Durante la escritura o pegado
        $el.on("input.comaDecimal paste.comaDecimal", function () {
            const self = this;
            requestAnimationFrame(() => normalizarEntradaComaDecimal(self, decimalesMax));
        });

        // Al salir del campo: miles con '.' y decimales con ','
        $el.on("blur.comaDecimal", function () {
            const formateado = formatearMilesYComaDecimal(this.value, decimalesMax, rellenarCeros);
            if (formateado !== "") {
                this.value = formateado;
            } else if (rellenarCeros) {
                this.value = decimalesMax > 0 ? "0," + "0".repeat(decimalesMax) : "0";
            }
        });
    });
}
