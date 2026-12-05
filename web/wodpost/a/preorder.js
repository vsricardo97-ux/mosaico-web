/* Pre-pedido de Wodpost en App Store. Apagado mientras PREORDER_URL esté vacío:
   la web sigue con "Pronto en la App Store" y el aviso por correo.
   Para encender: pegar aquí el enlace de la ficha de App Store Connect (https://apps.apple.com/...)
   Para el día de salida: cambiar la insignia por "Download on the App Store" (norma de Apple). */
(function () {
  var PREORDER_URL = '';
  if (!PREORDER_URL) return;
  var en = document.documentElement.lang === 'en';
  var puertas = document.querySelectorAll('.puerta[data-puerta="iphone"]');
  for (var i = 0; i < puertas.length; i++) {
    var a = document.createElement('a');
    a.className = 'insignia-preorder';
    a.href = PREORDER_URL;
    var img = document.createElement('img');
    img.src = '/wodpost/a/badge-pre-order-app-store.svg';
    img.alt = "Pre-order on the App Store";
    img.width = 165; img.height = 56;
    a.appendChild(img);
    var nota = document.createElement('p');
    nota.className = 'puerta-nota';
    nota.textContent = en ? 'Pre-order now. It downloads to your iPhone on release day.' : 'Resérvala ya. El día que salga se descarga sola en tu iPhone.';
    puertas[i].textContent = '';
    puertas[i].appendChild(a);
    puertas[i].appendChild(nota);
  }
  var barra = document.querySelectorAll('.barra-iphone, a[href="#avisame"]');
  for (var j = 0; j < barra.length; j++) barra[j].href = PREORDER_URL;
  var ocultar = document.querySelectorAll('.aviso-portada, #avisame');
  for (var k = 0; k < ocultar.length; k++) ocultar[k].hidden = true;
})();
