document.addEventListener("DOMContentLoaded", () => {
  const inputRegex = document.getElementById("expresion");
  const inputTexto = document.getElementById("textoPrueba");
  const boton = document.getElementById("verificar");

  boton.addEventListener("click", () => {
    const regexStr = inputRegex.value.trim();
    const texto = inputTexto.value;

    if (!regexStr) {
      alert("Ingresa una expresión");
      return;
    }

    if (!texto) {
      alert("Ingresa un texto");
      return;
    }

    let patron = regexStr;
    let flags = "";

    // regex tipo /expresion/flags
    const formato = regexStr.match(/^\/(.+)\/([igmuy]*)$/);

    if (formato) {
      patron = formato[1];
      flags = formato[2];
    }

    // Si el usuario puso un rango simple como [a-z], añadir + automáticamente
    if (/^\[[^\]]+\]$/.test(patron)) {
      patron = patron + "+";
    }

    // Forzar coincidencia total
    if (!patron.startsWith("^")) patron = "^" + patron;
    if (!patron.endsWith("$")) patron = patron + "$";

    let regex;

    try {
      regex = new RegExp(patron, flags);
    } catch (e) {
      alert("La expresión es incorrecta");
      return;
    }

    const resultado = regex.test(texto);

    alert(resultado ? "sí" : "no");
  });
});
