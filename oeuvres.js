/* ============================================================
   oeuvres.js (v1, 15 déc. 2026) — « Une œuvre pour aller plus loin »
   Commun aux applis Mneméducation. Après la correction d'une question, quand l'énoncé, l'explication ou le titre
   de l'exercice parlent d'un point du programme relié à une œuvre de Mnemart (colonnes rouges « Lien programme »
   des fichiers d'œuvres de Stéphane), un encart montre l'œuvre, son artiste, et une petite activité à faire.
   Les données viennent de ../oeuvres-programme.json, fabriqué à partir de ces fichiers Excel.
   Règles : une seule œuvre par exercice ; la même œuvre ne revient pas avant que les autres aient été vues.
   ============================================================ */
(function () {
  'use strict';
  const APP = (location.pathname.match(/\/(histogeo|sciences|maths|textes|ortho|gram)\//) || [])[1] || '';
  if (!APP || /[?&]atelier=1/.test(location.search)) return;
  let OEUVRES = [];
  const vues = () => { try { return JSON.parse(localStorage.getItem('mnemo-oeuvres-vues') || '[]'); } catch (e) { return []; } };
  const marque = (t) => { try { const L = vues().filter((x) => x !== t); L.push(t); localStorage.setItem('mnemo-oeuvres-vues', JSON.stringify(L.slice(-60))); } catch (e) {} };
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const net = (s) => String(s || '').replace(/<[^>]+>/g, ' ');
  const ev = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };

  /* Les mots-clés doivent commencer un mot : « port » ne doit pas se déclencher dans « rapport », ni « aire » dans « solitaire ». */
  const motif = (o) => o.__rx || (o.__rx = new RegExp('(?<![\\p{L}])(?:' + o.mots + ')', 'iu'));
  function choisit(q, jeu, zone) {
    const cls = (jeu && jeu.classes && jeu.classes[0]) || '';
    const texte = [q.enonce, q.q, q.explication, q.e, q.rep, jeu && (jeu.titre || jeu.titreComplet)].map(net).join(' ');
    const deja = ((zone && zone.innerHTML) || '') + ' ' + texte;
    const dejaLa = (o) => {   /* pas d'encart pour l'œuvre que la question montre déjà (même titre ou même fichier d'image) */
      const n = o.image.replace(/ /g, '_'), t = o.titre.toLowerCase();
      return deja.includes(n) || deja.includes(encodeURIComponent(n)) || deja.includes(o.image) || deja.toLowerCase().includes(t);
    };
    const L = OEUVRES.filter((o) => o.app === APP && (!o.cls || !cls || o.cls === cls) && o.mots && motif(o).test(texte) && !dejaLa(o));
    if (!L.length) return null;
    const V = vues();
    L.sort((a, b) => V.indexOf(a.titre) - V.indexOf(b.titre));   /* jamais vue d'abord (indexOf = -1), puis la plus ancienne */
    return L[0];
  }
  function encart(o) {
    const n = encodeURIComponent(o.image.replace(/ /g, '_'));
    return `<aside class="mnemo-oeuvre">
      <div class="mnemo-oeuvre-titre">🖼️ Une œuvre pour aller plus loin</div>
      <div class="mnemo-oeuvre-corps"><figure><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${n}?width=520" alt="${esc(o.titre)}" loading="lazy" onerror="this.closest('figure').style.display='none'" /></figure>
      <div class="mnemo-oeuvre-texte"><b><i>${esc(o.titre)}</i></b>, ${esc(o.artiste)}${o.date ? ` (${esc(o.date)})` : ''}${o.lieu ? `<br><small>${esc(o.lieu)}</small>` : ''}
        ${o.metier ? `<div class="mnemo-oeuvre-metier">On y voit : ${esc(o.metier.toLowerCase())}</div>` : ''}
        ${o.prolongement ? `<div class="mnemo-oeuvre-activite">✏️ À toi : ${esc(o.prolongement)}</div>` : ''}
        <small><a href="https://commons.wikimedia.org/wiki/File:${n}" target="_blank" rel="noopener">Image Wikimedia Commons</a> · <a href="https://mnemart.fr" target="_blank" rel="noopener">Mnemart</a></small></div></div>
    </aside>`;
  }
  function style() {
    if (document.getElementById('mnemo-oeuvres-style')) return;
    const st = document.createElement('style'); st.id = 'mnemo-oeuvres-style';
    st.textContent = `.mnemo-oeuvre{margin:14px auto 4px;max-width:720px;padding:8px 12px 10px;border:1px solid rgba(255,214,140,.5);border-radius:10px;background:rgba(255,214,140,.08);text-align:left}
.mnemo-oeuvre-titre{font-size:.8rem;color:#ffd68c;letter-spacing:.03em;margin-bottom:6px}
.mnemo-oeuvre-corps{display:flex;gap:14px;align-items:center}.mnemo-oeuvre figure{margin:0;flex:0 0 auto}.mnemo-oeuvre img{display:block;max-width:200px;max-height:24vh;border-radius:6px;box-shadow:0 2px 10px rgba(0,0,0,.4)}
.mnemo-oeuvre-texte{font-size:.86rem;line-height:1.4;color:rgba(244,241,230,.92)}.mnemo-oeuvre-texte small{opacity:.8}.mnemo-oeuvre a{color:rgba(143,211,255,.9)}
.mnemo-oeuvre-metier{margin-top:4px;font-style:italic}.mnemo-oeuvre-activite{margin:6px 0 4px;color:#ffe2a8}
@media (max-width:640px){.mnemo-oeuvre-titre{text-align:center}.mnemo-oeuvre-corps{flex-direction:column;text-align:center}.mnemo-oeuvre img{max-width:100%;max-height:22vh}}`;
    document.head.appendChild(st);
  }
  function branche() {
    if (typeof repondu !== 'function' || repondu.__mnemoOeuvre) return;
    const avant = repondu;
    const apres = function () {
      const r = avant.apply(this, arguments);
      try {
        const g = ev('game'), jeu = ev('currentGame'), q = g && g.questions && g.questions[g.index];
        const zone = document.getElementById('nat-sentence');
        if (!q || !zone || !g || g.__oeuvreMontree || zone.querySelector('.mnemo-oeuvre')) return r;
        const o = choisit(q, jeu, zone); if (!o) return r;
        g.__oeuvreMontree = true; marque(o.titre); style();
        zone.insertAdjacentHTML('beforeend', encart(o));
      } catch (e) { console.warn('Œuvre', e); }
      return r;
    };
    apres.__mnemoOeuvre = true;
    try { repondu = apres; } catch (e) {}
  }
  fetch('../oeuvres-programme.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).then((L) => {
    OEUVRES = (L || []).filter((o) => o.app === APP);
    if (OEUVRES.length) branche();
  }).catch(() => {});
  window.MNEMO_OEUVRES = { version: 'v1', liste: () => OEUVRES };
})();
