// Muestra el código que viene tras # en el enlace. No envía nada a ningún sitio.
(function () {
  var byId = function (id) { return document.getElementById(id); };
  var code = "";
  function read() {
    var raw = location.hash.slice(1).toUpperCase().replace(/-/g, "");
    code = /^[A-Z2-9]{8}$/.test(raw) ? raw : "";
    var shown = code ? code.slice(0, 4) + "-" + code.slice(4) : "";
    byId("codigo").textContent = shown;
    // Letra a letra para los lectores de pantalla
    byId("codigo").setAttribute("aria-label", shown.replace("-", "").split("").join(" "));
    byId("con-codigo").hidden = !code;
    byId("sin-codigo").hidden = !!code;
    byId("abrir").href = code ? "cuadra://unirse?code=" + code : "cuadra://unirse";
    byId("idioma").href = byId("idioma").getAttribute("data-base") + (code ? "#" + code : "");
    byId("aviso").textContent = "";
  }
  byId("copiar").addEventListener("click", function () {
    var out = byId("aviso"), shown = byId("codigo").textContent;
    var ok = function () { out.textContent = out.getAttribute("data-ok"); };
    var manual = function () {
      var r = document.createRange(); r.selectNodeContents(byId("codigo"));
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      out.textContent = out.getAttribute("data-manual");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shown).then(ok, manual);
    else manual();
  });
  window.addEventListener("hashchange", read);
  read();
})();
