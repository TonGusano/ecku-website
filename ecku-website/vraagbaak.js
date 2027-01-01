/* Zoeken en rekenen in de vraagbaak. Alles gebeurt op het apparaat van de bezoeker. */
(function () {
  var vragen = window.ECKU_VRAGEN || [];
  var zoek = document.getElementById('vb-zoek');
  var keuzes = document.getElementById('vb-keuzes');
  var lijst = document.getElementById('vb-lijst');
  var melding = document.getElementById('vb-melding');
  var gekozen = '';

  var STOP = ('de het een en of ik je jij mij mijn me we wij is zijn ben wat hoe waar wanneer waarom welke wie kan kun moet mag ' +
    'wil heb hebben heeft met van voor op in aan te ter bij naar om als dan dat die dit deze er nog wel niet geen ook ' +
    'over uit door tot maar nu al zo veel meer minder word wordt worden doe doen gaat ga krijg krijgen').split(' ');

  function kaal(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9+]+/g, ' ').trim(); }
  function woorden(t) { return kaal(t).split(' ').filter(function (w) { return w.length > 1 && STOP.indexOf(w) < 0; }); }

  var index = vragen.map(function (q) { return { q: q, v: woorden(q.v), t: woorden(q.t || ''), a: woorden(q.a) }; });

  /* Woorden lijken op elkaar als ze gelijk zijn of het ene in het andere zit (batterij in thuisbatterij) */
  function lijkt(gezocht, woord) {
    if (gezocht === woord) return 1;
    if (gezocht.length >= 5 && woord.indexOf(gezocht) >= 0) return 0.8;
    if (woord.length >= 5 && gezocht.indexOf(woord) >= 0) return 0.7;
    if (gezocht.length >= 5 && woord.length >= 5 && gezocht.slice(0, 5) === woord.slice(0, 5)) return 0.6;
    return 0;
  }
  function beste(gezocht, rij) { return rij.reduce(function (m, w) { return Math.max(m, lijkt(gezocht, w)); }, 0); }

  function zoekVragen(tekst) {
    var gz = woorden(tekst);
    if (!gz.length) return [];
    var uit = index.map(function (r) {
      var punten = 0;
      gz.forEach(function (g) { punten += 5 * beste(g, r.v) + 3 * beste(g, r.t) + 1 * beste(g, r.a); });
      return { q: r.q, p: punten };
    }).filter(function (r) { return r.p >= 3; }).sort(function (a, b) { return b.p - a.p; });
    if (!uit.length) return [];
    return uit.filter(function (r) { return r.p >= uit[0].p * 0.4; }).slice(0, 6).map(function (r) { return r.q; });
  }

  function veilig(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function opmaak(t) {
    var uit = '', inLijst = false;
    veilig(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').split('\n').forEach(function (regel) {
      if (regel.indexOf('- ') === 0) { if (!inLijst) { uit += '<ul>'; inLijst = true; } uit += '<li>' + regel.slice(2) + '</li>'; return; }
      if (inLijst) { uit += '</ul>'; inLijst = false; }
      uit += '<p>' + regel + '</p>';
    });
    return uit + (inLijst ? '</ul>' : '');
  }

  function bronnen(b) {
    if (!b || !b.length) return '';
    return '<div class="vb-bron">Bron: ' + b.map(function (x) {
      if (!x[1]) return veilig(x[0]);
      var buiten = x[1].charAt(0) !== '#';
      return '<a href="' + veilig(x[1]) + '"' + (buiten ? ' target="_blank" rel="noopener"' : '') + '>' + veilig(x[0]) + '</a>';
    }).join(', ') + '</div>';
  }

  function toon(items, open) {
    lijst.innerHTML = items.map(function (q, i) {
      return '<details class="vb-item"' + (open && i === 0 ? ' open' : '') + '><summary>' + veilig(q.v) + '</summary>' +
        '<div class="vb-antwoord">' + opmaak(q.a) + bronnen(q.b) + '</div></details>';
    }).join('');
  }

  function ververs() {
    var tekst = zoek.value.trim();
    Array.prototype.forEach.call(keuzes.children, function (k) { k.setAttribute('aria-pressed', String(!tekst && k.textContent === gekozen)); });
    if (tekst) {
      var gevonden = zoekVragen(tekst);
      melding.textContent = gevonden.length ? '' : 'Daar vond ik niets over. Probeer een ander woord, kies een onderwerp of mail info@ecku.nl.';
      toon(gevonden, true);
    } else {
      melding.textContent = '';
      toon(vragen.filter(function (q) { return q.c === gekozen; }), false);
    }
  }

  vragen.forEach(function (q) {
    if (Array.prototype.some.call(keuzes.children, function (k) { return k.textContent === q.c; })) return;
    var knop = document.createElement('button');
    knop.type = 'button';
    knop.textContent = q.c;
    knop.addEventListener('click', function () { gekozen = (gekozen === q.c && !zoek.value) ? '' : q.c; zoek.value = ''; ververs(); });
    keuzes.appendChild(knop);
  });
  zoek.addEventListener('input', ververs);
  ververs();

  /* Rekenhulpje */
  var kwh = document.getElementById('vb-kwh'), prijs = document.getElementById('vb-prijs');
  var vergoeding = document.getElementById('vb-vergoeding'), uitkomst = document.getElementById('vb-uitkomst');
  function euro(b) { return '€' + Math.round(b).toLocaleString('nl-NL'); }
  function reken() {
    var k = parseFloat(kwh.value), p = parseFloat(prijs.value), v = parseFloat(vergoeding.value);
    if (!(k >= 0) || !(p >= 0) || isNaN(v)) { uitkomst.textContent = 'Vul bij alle drie de vakjes een getal in.'; return; }
    var verschil = k * Math.max(p - v, 0) / 100;
    var zelf = Math.min(500, k) * Math.max(p - v, 0) / 100;
    uitkomst.innerHTML = 'Zonder salderen ben je ongeveer <strong>' + euro(verschil) + ' per jaar</strong> duurder uit (' + euro(verschil / 12) + ' per maand).' +
      (k > 0 ? '<br>Gebruik je ' + Math.min(500, k).toLocaleString('nl-NL') + ' kWh daarvan zelf op zonnige uren, dan win je ongeveer ' + euro(zelf) + ' terug.' : '');
  }
  [kwh, prijs, vergoeding].forEach(function (el) { el.addEventListener('input', reken); });
  reken();
})();
