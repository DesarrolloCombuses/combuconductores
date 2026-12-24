/* ==========================================================================
   Saludo de Navidad 2026 · Desarrollo Tecnológico Combuses
   --------------------------------------------------------------------------
   Archivo que se carga solo, igual en todos los programas.
   - Sale el 24 y el 25 de diciembre de 2026 (hora del celular o del PC).
     Antes y después no hace nada.
   - Una vez al día en cada programa y en cada equipo.
   - En la pantalla de la terminal (data-modo="pantalla") se cierra sola a
     los 20 segundos y vuelve a salir cada hora.
   - Para verlo cualquier día: agregar ?navidad=ver a la dirección.
   - No toca nada del programa: va en su propia capa (Shadow DOM) y no
     guarda nada en la base de datos.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__navidadCombuses2026) return;
  window.__navidadCombuses2026 = true;

  var INICIO = new Date(2026, 11, 24, 0, 0, 0);   // 24-dic 00:00
  var FIN = new Date(2026, 11, 26, 0, 0, 0);      // hasta el 25-dic 23:59
  var LOGO = "data:image/png;base64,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";

  var script = document.currentScript;
  var modo = (script && script.getAttribute("data-modo")) || "normal";
  var forzado = /[?&]navidad=ver\b/.test(location.search);

  try { if (window.top !== window.self) return; } catch (e) { return; }  // dentro de otro programa: no
  var ahora = new Date();
  if (!forzado && (ahora < INICIO || ahora >= FIN)) return;

  function hoy() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  var CLAVE = "navidad2026:" + location.pathname;
  function yaLoVio() { try { return localStorage.getItem(CLAVE) === hoy(); } catch (e) { return false; } }
  function marcarVisto() { try { localStorage.setItem(CLAVE, hoy()); } catch (e) { /* sin memoria: no pasa nada */ } }

  // letra cursiva para el título (si no carga, queda una con serifa)
  function cargarLetra() {
    if (document.getElementById("navidad-combuses-letra")) return;
    var l = document.createElement("link");
    l.id = "navidad-combuses-letra";
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap";
    (document.head || document.documentElement).appendChild(l);
  }

  var CSS = [
    ":host{all:initial}",
    "*{box-sizing:border-box;margin:0;padding:0}",
    ".fondo{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;",
    " padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));",
    " background:radial-gradient(ellipse at 50% 30%,rgba(18,42,84,.78),rgba(5,12,28,.9));",
    " -webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);",
    " font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#fff;",
    " opacity:0;transition:opacity .45s ease;overflow:hidden}",
    ".fondo.ver{opacity:1}",
    ".nieve{position:absolute;inset:0;pointer-events:none;overflow:hidden}",
    ".copo{position:absolute;top:-6vh;border-radius:50%;background:#fff;opacity:.85;",
    " animation:caer linear infinite,mecer ease-in-out infinite alternate}",
    "@keyframes caer{to{transform:translateY(112vh)}}",
    "@keyframes mecer{from{margin-left:-14px}to{margin-left:14px}}",
    ".tarjeta{position:relative;width:min(100%,27rem);max-height:100%;overflow:auto;border-radius:26px;",
    " padding:3.2rem 1.6rem 1.5rem;text-align:center;",
    " background:linear-gradient(165deg,#9f1239 0%,#7f1d1d 46%,#4c0f17 100%);",
    " box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,215,140,.28);",
    " transform:translateY(24px) scale(.94);transition:transform .55s cubic-bezier(.2,.9,.3,1.25)}",
    ".fondo.ver .tarjeta{transform:none}",
    ".tarjeta::before{content:'';position:absolute;inset:10px;border-radius:18px;pointer-events:none;",
    " border:1.5px dashed rgba(255,215,140,.35)}",
    ".bolas{position:absolute;top:0;left:0;right:0;height:0;pointer-events:none}",
    ".bola{position:absolute;top:0;transform-origin:50% 0;animation:balanceo 3.2s ease-in-out infinite alternate}",
    ".bola i{display:block;width:1.5px;margin:0 auto;background:rgba(255,215,140,.75)}",
    ".bola b{display:block;border-radius:50%;margin-top:-1px;box-shadow:inset -4px -5px 8px rgba(0,0,0,.25),inset 3px 3px 6px rgba(255,255,255,.45)}",
    ".bola b::before{content:'';display:block;width:30%;height:16%;margin:-12% auto 0;border-radius:2px;background:#e9c46a}",
    "@keyframes balanceo{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}",
    ".cerrar{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:50%;border:0;cursor:pointer;",
    " background:rgba(255,255,255,.14);color:#fff;font:600 22px/40px system-ui,sans-serif;z-index:2}",
    ".cerrar:hover{background:rgba(255,255,255,.26)}",
    ".cerrar:focus-visible,.boton:focus-visible{outline:2px solid rgba(255,217,138,.8);outline-offset:3px}",
    ".arbol{display:block;width:7.2rem;height:auto;margin:0 auto .35rem;filter:drop-shadow(0 8px 14px rgba(0,0,0,.35))}",
    ".estrella{transform-origin:60px 14px;animation:brillo 2.2s ease-in-out infinite}",
    "@keyframes brillo{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.75;transform:scale(1.12)}}",
    ".luz{animation:titilar 1.6s ease-in-out infinite}",
    "@keyframes titilar{0%,100%{opacity:1}50%{opacity:.25}}",
    "h2{font-family:'Great Vibes','Georgia','Times New Roman',serif;font-weight:400;font-size:3.1rem;line-height:1.05;",
    " color:#ffe3a3;text-shadow:0 2px 0 rgba(0,0,0,.25),0 0 22px rgba(255,200,90,.35);margin:.1rem 0 .7rem}",
    "p{font-size:1.02rem;line-height:1.55;color:#fff3ea;max-width:22rem;margin:0 auto .7rem}",
    "p.ano{color:#ffd98a;font-weight:600}",
    ".firma{display:flex;flex-direction:column;align-items:center;gap:.45rem;margin:1.1rem 0 1.2rem}",
    ".firma small{font-size:.85rem;letter-spacing:.06em;color:#f7d6c8}",
    ".ficha{display:inline-flex;flex-direction:column;align-items:center;gap:.25rem;background:#fff;border-radius:14px;",
    " padding:.55rem 1rem .5rem;box-shadow:0 6px 18px rgba(0,0,0,.25)}",
    ".ficha img{display:block;width:9.5rem;height:auto}",
    ".ficha span{font-size:.78rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#3b39b5}",
    ".boton{display:inline-block;border:0;cursor:pointer;border-radius:999px;padding:.85rem 1.6rem;min-height:48px;",
    " font:700 1rem/1.2 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#4c0f17;",
    " background:linear-gradient(180deg,#ffe8a8,#f4c25b);box-shadow:0 6px 0 #b8862b,0 10px 22px rgba(0,0,0,.3);",
    " transition:transform .12s ease,box-shadow .12s ease}",
    ".boton:active{transform:translateY(4px);box-shadow:0 2px 0 #b8862b,0 6px 14px rgba(0,0,0,.3)}",
    ".cuenta{margin-top:.8rem;font-size:.8rem;color:#f7d6c8;opacity:.85}",
    /* pantalla grande de la terminal: todo más grande */
    ".pantalla .tarjeta{width:min(100%,40rem);font-size:1.45em}",
    ".pantalla h2{font-size:4.6rem}",
    ".pantalla p{font-size:1.5rem;max-width:34rem}",
    ".pantalla .arbol{width:10.5rem}",
    ".pantalla .ficha img{width:13rem}",
    "@media (max-height:640px){.arbol{width:5rem}.tarjeta{padding-top:2.6rem}h2{font-size:2.5rem}}",
    "@media (prefers-reduced-motion:reduce){.copo,.bola,.estrella,.luz{animation:none}.fondo,.tarjeta{transition:none}}"
  ].join("\n");

  var ARBOL = [
    '<svg class="arbol" viewBox="0 0 120 150" aria-hidden="true">',
    '<defs><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fa86a"/><stop offset="1" stop-color="#1d6b3f"/></linearGradient></defs>',
    '<rect x="52" y="122" width="16" height="20" rx="3" fill="#7c4a26"/>',
    '<path d="M60 22 L92 64 H76 L102 98 H82 L110 128 H10 L38 98 H18 L44 64 H28 Z" fill="url(#v)"/>',
    '<path d="M36 70 Q60 82 86 66 M26 104 Q60 118 96 100" stroke="#ffd98a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>',
    '<g class="estrella"><path d="M60 2 l4.4 9 9.9 1.4-7.2 7 1.7 9.8L60 24.6l-8.8 4.6 1.7-9.8-7.2-7 9.9-1.4z" fill="#ffd34d" stroke="#fff1b8" stroke-width="1"/></g>',
    '<circle class="luz" cx="48" cy="56" r="3.4" fill="#ff5a5f"/>',
    '<circle class="luz" cx="70" cy="62" r="3.4" fill="#ffe066" style="animation-delay:.4s"/>',
    '<circle class="luz" cx="42" cy="84" r="3.4" fill="#7cc6ff" style="animation-delay:.8s"/>',
    '<circle class="luz" cx="78" cy="88" r="3.4" fill="#ff5a5f" style="animation-delay:1.2s"/>',
    '<circle class="luz" cx="58" cy="94" r="3.4" fill="#ffffff" style="animation-delay:.2s"/>',
    '<circle class="luz" cx="32" cy="116" r="3.4" fill="#ffe066" style="animation-delay:.6s"/>',
    '<circle class="luz" cx="62" cy="114" r="3.4" fill="#7cc6ff" style="animation-delay:1s"/>',
    '<circle class="luz" cx="90" cy="118" r="3.4" fill="#ff5a5f" style="animation-delay:1.4s"/>',
    '<rect x="16" y="130" width="22" height="14" rx="2" fill="#2563eb"/><rect x="25" y="130" width="4" height="14" fill="#ffd34d"/>',
    '<rect x="84" y="128" width="20" height="16" rx="2" fill="#16a34a"/><rect x="92" y="128" width="4" height="16" fill="#fca5a5"/>',
    '</svg>'
  ].join("");

  function bolas() {
    var datos = [[9, 34, 22, "#ffd34d", 0], [23, 18, 16, "#e5f0ff", 0.6], [63, 22, 18, "#34d399", 0.3], [76, 40, 24, "#ffd34d", 0.9]];
    return datos.map(function (b) {
      return '<span class="bola" style="left:' + b[0] + '%;animation-delay:-' + b[4] + 's"><i style="height:' + b[1] +
        'px"></i><b style="width:' + b[2] + 'px;height:' + b[2] + 'px;background:radial-gradient(circle at 35% 30%,#fff,' + b[3] + ' 45%)"></b></span>';
    }).join("");
  }

  function copos(n) {
    var h = "";
    for (var i = 0; i < n; i++) {
      var t = 2 + Math.random() * 5;
      h += '<span class="copo" style="left:' + (Math.random() * 100).toFixed(1) + "%;width:" + t.toFixed(1) + "px;height:" + t.toFixed(1) +
        "px;opacity:" + (0.45 + Math.random() * 0.5).toFixed(2) + ";animation-duration:" + (7 + Math.random() * 9).toFixed(1) + "s," +
        (2 + Math.random() * 3).toFixed(1) + "s;animation-delay:-" + (Math.random() * 14).toFixed(1) + "s,-" + (Math.random() * 3).toFixed(1) + 's"></span>';
    }
    return h;
  }

  var abierto = null;

  function mostrar() {
    if (abierto || !document.body) return;
    cargarLetra();
    var anfitrion = document.createElement("div");
    anfitrion.setAttribute("data-navidad-combuses", "2026");
    var raiz = anfitrion.attachShadow ? anfitrion.attachShadow({ mode: "open" }) : anfitrion;
    var enPantalla = modo === "pantalla";
    raiz.innerHTML =
      "<style>" + CSS + "</style>" +
      '<div class="fondo' + (enPantalla ? " pantalla" : "") + '" part="fondo">' +
      '<div class="nieve">' + copos(enPantalla ? 70 : 42) + "</div>" +
      '<div class="tarjeta" role="dialog" aria-modal="true" aria-labelledby="navidad-titulo" aria-describedby="navidad-texto">' +
      '<div class="bolas">' + bolas() + "</div>" +
      (enPantalla ? "" : '<button class="cerrar" type="button" aria-label="Cerrar el saludo de Navidad">×</button>') +
      ARBOL +
      '<h2 id="navidad-titulo">¡Feliz Navidad!</h2>' +
      '<p id="navidad-texto">Gracias por cada viaje, cada turno y cada esfuerzo que hicieron posible este año. ' +
      "Que esta Navidad llegue llena de paz, salud y alegría para ustedes y sus familias.</p>" +
      '<p class="ano">¡Que el 2027 nos encuentre unidos y avanzando juntos!</p>' +
      '<div class="firma"><small>Con cariño, de parte de</small>' +
      '<span class="ficha"><img alt="Combuses" src="' + LOGO + '"><span>Desarrollo Tecnológico</span></span></div>' +
      (enPantalla ? "" : '<button class="boton" type="button">¡Gracias, igualmente! 🎄</button>') +
      "</div></div>";
    document.body.appendChild(anfitrion);
    abierto = anfitrion;
    marcarVisto();

    var fondo = raiz.querySelector(".fondo");
    var antes = document.activeElement;
    var temporizador = null;

    function cerrar() {
      if (!abierto) return;
      document.removeEventListener("keydown", tecla, true);
      if (temporizador) clearTimeout(temporizador);
      fondo.classList.remove("ver");
      var quitar = anfitrion;
      abierto = null;
      setTimeout(function () { if (quitar.parentNode) quitar.parentNode.removeChild(quitar); }, 480);
      try { if (antes && antes.focus) antes.focus(); } catch (e) { /* nada */ }
    }
    function tecla(ev) {
      if (ev.key === "Escape") { ev.stopPropagation(); cerrar(); }
    }
    fondo.addEventListener("click", function (ev) { if (ev.target === fondo) cerrar(); });
    var x = raiz.querySelector(".cerrar");
    var b = raiz.querySelector(".boton");
    if (x) x.addEventListener("click", cerrar);
    if (b) b.addEventListener("click", cerrar);
    document.addEventListener("keydown", tecla, true);

    requestAnimationFrame(function () {
      requestAnimationFrame(function () { fondo.classList.add("ver"); });
    });
    if (b) setTimeout(function () { try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } }, 120);
    if (enPantalla) temporizador = setTimeout(cerrar, 20000);
  }

  function arrancar() {
    cargarLetra();   // antes de mostrar, para que la letra alcance a llegar
    if (modo === "pantalla") {
      setTimeout(mostrar, 4000);
      setInterval(function () {
        var t = new Date();
        if (forzado || (t >= INICIO && t < FIN)) mostrar();
      }, 60 * 60 * 1000);
      return;
    }
    if (!forzado && yaLoVio()) return;
    setTimeout(mostrar, 1200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arrancar);
  else arrancar();

  window.NavidadCombuses = { mostrar: mostrar };
})();
