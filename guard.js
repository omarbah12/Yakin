// Filet de sécurité : une erreur ne doit plus rester silencieuse.
// Elle s’affiche dans un message discret, et reste visible dans la console.
(function () {
  function show(msg) {
    console.error(msg);
    var el = document.getElementById("toast");
    if (el) { el.textContent = "Une erreur est survenue : " + msg; el.classList.add("show"); setTimeout(function () { el.classList.remove("show"); }, 4000); }
  }
  window.addEventListener("error", function (e) { show(e.message || "erreur inconnue"); });
  window.addEventListener("unhandledrejection", function (e) { show((e.reason && e.reason.message) || "erreur de traitement"); });
})();
