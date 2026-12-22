/* ======================================================================================
   DIAPORAMAS : LES EFFETS DE LA TABLE DE MONTAGE DE MNEMART (22 déc. 2026, demande de Stéphane)
   « Si tu peux rajouter les autres fonctionnalités qui étaient dans l'atelier Mnemart, comme les fondus, les titres
     et la double ligne, ça sera parfait. »
   Pourquoi un fichier à part : les six applications ont le même lecteur de diaporamas. Plutôt que de le recopier six
   fois, ce fichier, chargé après le programme de chaque application, lui apprend les balises de l'atelier de textes :
   - [image: adresse | légende | noir 1,5]   l'effet d'arrivée de l'image : « enchaîné 2 » (fondu enchaîné), « noir 1,5 »
                                              (fondu au noir), « coupe » (changement net) ; sans rien, fondu enchaîné de 1,6 s ;
   - [titre: Titre | sous-titre | 5]         la page titre sur fond noir, au début (durée en secondes, facultative) ;
   - [sortie: noir 2] ou [sortie: coupe]      la fin du film : fondu au noir de 2 s, ou noir net ;
   - [incrust: adresse | …] … [incrust-fin]   la LIGNE 2 de la table de montage : une image posée par-dessus l'image
                                              principale, soit à côté d'elle (juxtaposition : cadre X Y L, principale X Y T),
                                              soit à sa place (inclusion), avec son fondu ; « detail » et « zone » = un détail agrandi.
   Les textes sans ces balises se jouent exactement comme avant.
   v2 (22 déc. 2026) : vrai fondu enchaîné (image chargée d'avance, puis les deux images se croisent).
   ====================================================================================== */
(function () {
  'use strict';
  if (typeof diapoDecoupe !== 'function' || typeof diapoFilm === 'undefined') return;
  const F = diapoFilm;
  const num = (v, d) => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isNaN(x) ? d : x; };
  const minu = (f, ms) => (typeof diapoMinuteur === 'function' ? diapoMinuteur(f, ms) : setTimeout(f, ms));

  /* l'effet d'une image : { type: fade | black | cut, ms } (mêmes mots que dans l'atelier) */
  function effet(raw) {
    raw = String(raw || '').trim(); if (!raw) return null;
    const m = raw.match(/^(encha\S*|fondu\S*|noir|black|coupe|cut|fade|split)?\s*(\d+(?:[.,]\d+)?)?\s*s?$/i);
    if (!m || (!m[1] && !m[2])) return null;
    const w = (m[1] || '').toLowerCase();
    return { type: /^(noir|black)/.test(w) ? 'black' : /^(coupe|cut)/.test(w) ? 'cut' : 'fade', ms: m[2] ? Math.round(num(m[2], 0) * 1000) : null };
  }
  /* une image de la ligne 2, comme l'atelier l'écrit (et les anciennes formes « petite | bas-droite ») */
  function incrust(body) {
    const parts = String(body || '').split('|').map((x) => x.trim());
    const o = { url: parts.shift() || '', mode: '', ox: 73, oy: 79, ow: 48, mx: 50, my: 50, sc: 100, zx: 50, zy: 50, zz: 1, zn: null, fx: null };
    let taille = '', pos = '', cadre = false;
    parts.forEach((q0) => {
      const q = q0.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); let m;
      if (/^incl/.test(q)) o.mode = 'incl';
      else if (/^juxta/.test(q)) o.mode = 'juxta';
      else if ((m = q.match(/^cadre\s+(-?[\d.,]+)\s+(-?[\d.,]+)\s+([\d.,]+)/))) { o.ox = num(m[1], 73); o.oy = num(m[2], 79); o.ow = num(m[3], 48); cadre = true; }
      else if ((m = q.match(/^detail\s+(-?[\d.,]+)\s+(-?[\d.,]+)\s+([\d.,]+)/))) { o.zx = num(m[1], 50); o.zy = num(m[2], 50); o.zz = Math.max(1, Math.min(10, num(m[3], 1))); }
      else if ((m = q.match(/^zone\s+(-?[\d.,]+)\s+(-?[\d.,]+)\s+(-?[\d.,]+)\s+(-?[\d.,]+)/))) {
        let [x1, y1, x2, y2] = [m[1], m[2], m[3], m[4]].map((v) => Math.max(0, Math.min(100, num(v, 0))));
        if (x2 < x1) [x1, x2] = [x2, x1]; if (y2 < y1) [y1, y2] = [y2, y1];
        if (x2 - x1 >= 1 && y2 - y1 >= 1) o.zn = [x1, y1, x2, y2];
      }
      else if ((m = q.match(/^princ\w*\s+(-?[\d.,]+)\s+(-?[\d.,]+)\s+([\d.,]+)/))) { o.mx = num(m[1], 50); o.my = num(m[2], 50); o.sc = num(m[3], 100); }
      else if (/^(petit|moyen|plein|grand)/.test(q)) taille = /^petit/.test(q) ? 'petite' : /^moyen/.test(q) ? 'moyenne' : 'pleine';
      else if (/(haut|bas|centre|milieu)/.test(q)) pos = /centre|milieu/.test(q) ? 'centre' : (/haut/.test(q) ? 'haut' : 'bas') + '-' + (/gauche/.test(q) ? 'gauche' : 'droite');
      else if (effet(q0)) o.fx = effet(q0);
    });
    if (!cadre && o.mode !== 'incl') {
      const t = taille || 'moyenne', p = pos || 'bas-droite';
      o.ow = t === 'petite' ? 30 : t === 'pleine' ? 100 : 48; const h = o.ow * 0.75;
      o.ox = /gauche/.test(p) ? 3 + o.ow / 2 : /droite/.test(p) ? 97 - o.ow / 2 : 50;
      o.oy = /haut/.test(p) ? 3 + h / 2 : /bas/.test(p) ? 97 - h / 2 : 50;
      if (!o.mode && t === 'pleine') o.mode = 'incl';
    }
    if (!o.mode) o.mode = 'juxta';
    return o.url ? o : null;
  }

  /* ---------- découper le texte : chaque morceau garde son image, son effet et l'image de la ligne 2 ---------- */
  const BALISE = /(\[\s*(?:image|img)\s*:[^\]]*\]|\[\s*(?:retour|fin)\s*(?:[|:][^\]]*)?\]|↩|\[\s*incrust(?:ation)?\s*:[^\]]*\]|\[\s*(?:incrust(?:ation)?[-\s]*fin|fin[-\s]*incrust(?:ation)?)\s*\])/i;
  window.diapoDecoupe = function (sav) {
    const meta = {};
    let t = String(sav.texte || '');
    t = t.replace(/\[\s*titre\s*:\s*([^\]]*)\]/gi, (m0, g) => {
      if (!meta.titre) {
        const p = String(g).split('|').map((x) => x.trim()); let ms = null;
        if (p.length > 1 && /^\d+(?:[.,]\d+)?\s*s?$/i.test(p[p.length - 1])) ms = Math.round(num(p.pop().replace(/\s*s$/i, ''), 4) * 1000);
        meta.titre = { t: p[0] || '', s: p.slice(1).filter(Boolean).join(' · '), ms };
      }
      return ' ';
    });
    t = t.replace(/\[\s*sortie\s*:\s*([^\]]*)\]/gi, (m0, g) => {
      if (!meta.sortie) { const coupe = /coupe|cut/i.test(g); const d = String(g).match(/(\d+(?:[.,]\d+)?)/); meta.sortie = { coupe, ms: d && !coupe ? Math.round(num(d[1], 1.5) * 1000) : null }; }
      return ' ';
    });
    const portrait = sav.portrait || { src: '', leg: '' };
    const morceaux = []; let img = portrait, ov = null;
    t.split(BALISE).forEach((m) => {
      if (!m || !m.trim()) return;
      let r;
      if ((r = m.match(/^\[\s*(?:image|img)\s*:\s*([^|\]]+)(?:\|([^\]]*))?\]$/i))) {
        const parts = String(r[2] || '').split('|').map((x) => x.trim());
        let fx = null; parts.slice(1).forEach((p) => { if (!fx) fx = effet(p); });
        img = { src: r[1].trim(), leg: parts[0] || '', fx }; return;
      }
      if (/^(\[\s*(?:retour|fin)\b|↩)/i.test(m) && !/incrust/i.test(m)) {
        img = portrait; const d = m.match(/[|:]\s*(\d+(?:[.,]\d+)?)/); morceaux.retourFinal = d ? num(d[1], 3) : 3; return;
      }
      if (/^\[\s*(?:incrust(?:ation)?[-\s]*fin|fin[-\s]*incrust)/i.test(m)) { ov = null; return; }
      if ((r = m.match(/^\[\s*incrust(?:ation)?\s*:\s*([^\]]*)\]$/i))) { ov = incrust(r[1]); return; }
      morceaux.retourFinal = 0;
      morceaux.push({ img, texte: m.trim(), ov });
    });
    morceaux.meta = meta;
    return morceaux;
  };

  /* ---------- montrer une image, avec son effet ---------- */
  const imgsDe = (box) => [...box.children].filter((e) => e.tagName === 'IMG');
  function legende(img) {
    const leg = $('diapo-legende'), cr = $('diapo-credit'); const txt = img.leg || '';
    if (leg.dataset.leg === txt) return;
    leg.dataset.leg = txt;
    [leg, cr].forEach((e) => { e.style.opacity = '0'; });
    minu(() => {
      if (typeof txItal === 'function') leg.innerHTML = txItal(txt); else leg.textContent = txt;
      const page = img.src && typeof diapoPageCommons === 'function' ? diapoPageCommons(img.src) : '';
      cr.classList.toggle('hidden', !page); if (page) cr.href = page;
      [leg, cr].forEach((e) => { e.style.opacity = '1'; });
    }, F.solo ? DIAPO_VOLETS_MS : 800);
  }
  /* attendre qu'une image soit chargée (au plus 2,5 s) avant de la faire apparaître : sinon elle surgit d'un coup */
  function prete(el, suite) {
    if (el.complete && el.naturalWidth) { suite(); return; }
    let fait = false; const go = () => { if (fait) return; fait = true; suite(); };
    el.addEventListener('load', go, { once: true }); el.addEventListener('error', go, { once: true }); minu(go, 2500);
  }
  function principale(img) {
    const film = $('diapo-film'), box = $('diapo-images');
    let el = imgsDe(box).find((e) => e.dataset.src === img.src);
    if (el && el.classList.contains('on') && !F.solo) { legende(img); return el; }
    if (!el) { el = new Image(); el.alt = ''; el.dataset.src = img.src; el.src = img.src; box.insertBefore(el, box.querySelector('.diapo-incrust')); }
    const fx = img.fx || { type: 'fade', ms: null };
    const autres = imgsDe(box).filter((e) => e !== el);
    if (F.solo) {
      /* la 1re image : les volets s'ouvrent ; une durée réglée dans l'atelier devient celle de l'ouverture */
      if (fx.ms) film.style.setProperty('--volets-ms', fx.ms + 'ms');
      el.style.transition = fx.type === 'cut' ? 'none' : `opacity ${fx.ms || 1600}ms ease, transform 1.2s ease`;
      autres.forEach((e) => { e.style.transition = 'none'; e.classList.remove('on'); });
      void el.offsetWidth; el.classList.add('on');
      legende(img);
      film.classList.remove('diapo-solo'); F.solo = false;
    } else if (fx.type === 'cut') {
      [el, ...autres].forEach((e) => { e.style.transition = 'none'; });
      autres.forEach((e) => e.classList.remove('on')); el.classList.add('on'); legende(img);
    } else if (fx.type === 'black') {
      const demi = Math.round((fx.ms || 1600) / 2);
      autres.forEach((e) => { e.style.transition = `opacity ${demi}ms ease`; e.classList.remove('on'); });
      el.style.transition = `opacity ${demi}ms ease, transform 1.2s ease`;
      const src = img.src; legende(img);
      minu(() => prete(el, () => { if (F.imgCourante === src) { box.insertBefore(el, box.querySelector('.diapo-incrust')); void el.offsetWidth; el.classList.add('on'); } }), demi);
    } else {
      /* v2 (22 déc. 2026, Stéphane : « l'image suivante apparaît directement, sans fondu, sur la précédente ») :
         un vrai fondu enchaîné. La nouvelle image passe au-dessus des autres, on attend qu'elle soit chargée, le
         navigateur enregistre son état de départ (invisible), puis les deux images se croisent en même temps. */
      const ms = fx.ms || 1600, src = img.src;
      const croise = () => {
        if (F.imgCourante !== src) return;
        box.insertBefore(el, box.querySelector('.diapo-incrust'));
        [el, ...autres].forEach((e) => { e.style.transition = `opacity ${ms}ms ease, transform 1.2s ease`; });
        void el.offsetWidth;
        autres.forEach((e) => e.classList.remove('on')); el.classList.add('on');
      };
      prete(el, croise); legende(img);
    }
    F.imgCourante = img.src;
    return el;
  }

  /* ---------- la ligne 2 : une image par-dessus l'image principale ---------- */
  function calque() {
    const box = $('diapo-images'); let c = box.querySelector('.diapo-incrust');
    if (!c) {
      c = document.createElement('div'); c.className = 'diapo-incrust';
      c.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden';
      box.appendChild(c);
    }
    return c;
  }
  function retireIncrust(ms) {
    const box = $('diapo-images'); const c = box && box.querySelector('.diapo-incrust');
    imgsDe(box || document.createElement('div')).forEach((e) => { e.style.transform = ''; });
    if (!c) return;
    [...c.children].forEach((fr) => {
      fr.style.transition = ms ? `opacity ${ms}ms ease` : 'none'; fr.style.opacity = '0';
      minu(() => fr.remove(), ms || 0);
    });
  }
  function poseIncrust(o, el) {
    const c = calque(); retireIncrust(0);
    const fr = document.createElement('div');
    const incl = o.mode === 'incl';
    fr.style.cssText = incl
      ? 'position:absolute;inset:0;overflow:hidden;background:#111214;opacity:0'
      : `position:absolute;left:${o.ox}%;top:${o.oy}%;width:${o.ow}%;transform:translate(-50%,-50%);overflow:hidden;opacity:0;box-shadow:0 4px 18px rgba(0,0,0,.55)`;
    const im = new Image(); im.alt = ''; im.src = o.url;
    im.style.cssText = incl ? 'width:100%;height:100%;object-fit:contain;display:block' : 'width:100%;height:auto;display:block;max-height:100%';
    /* un détail agrandi (« detail X Y Z » ou « zone x1 y1 x2 y2 » dans l'atelier) */
    let zx = o.zx, zy = o.zy, zz = o.zz;
    if (o.zn) { zx = (o.zn[0] + o.zn[2]) / 2; zy = (o.zn[1] + o.zn[3]) / 2; zz = Math.max(1, Math.min(10, 100 / Math.max(o.zn[2] - o.zn[0], o.zn[3] - o.zn[1]))); }
    if (zz > 1) { im.style.transformOrigin = `${zx}% ${zy}%`; im.style.transform = `scale(${zz})`; }
    fr.appendChild(im); c.appendChild(fr);
    const fx = o.fx || { type: 'fade', ms: null }; const ms = fx.type === 'cut' ? 0 : (fx.ms || 1200);
    void fr.offsetWidth;
    fr.style.transition = ms ? `opacity ${ms}ms ease` : 'none'; fr.style.opacity = '1';
    /* juxtaposition : l'image principale va à sa place et à sa taille pendant ce temps */
    if (!incl && el && (o.mx !== 50 || o.my !== 50 || o.sc !== 100)) el.style.transform = `translate(${o.mx - 50}%, ${o.my - 50}%) scale(${o.sc / 100})`;
  }

  window.diapoMontre = function (img) {
    const sav = F.savant; const portrait = (sav && sav.portrait) || {};
    const film = $('diapo-film');
    const m = F.morceaux[F.i]; const ov = m && m.img === img ? m.ov : null;
    const solo = !img || !img.src || img.src === portrait.src;
    let el = null;
    if (solo && ov) el = principale({ src: ov.url, leg: '', fx: ov.fx });   /* une image de la ligne 2 sur le portrait seul : elle ouvre l'écran */
    else if (solo) { film.classList.add('diapo-solo'); F.solo = true; }
    else el = principale(img);
    if (ov !== F.ovCourant) {
      const avant = F.ovCourant; F.ovCourant = ov;
      if (!ov || solo) retireIncrust(avant && avant.fx && avant.fx.type === 'cut' ? 0 : 1200);
      else poseIncrust(ov, el);
    }
  };

  /* ---------- la page titre ---------- */
  const lance = diapoLance;
  window.diapoLance = function (sav, opts) {
    F.ovCourant = null;
    lance(sav, opts);
    const lg = $('diapo-legende'); if (lg) lg.dataset.leg = '';
    /* les images du film sont chargées d'avance, pour que chaque fondu parte d'une image prête */
    (F.morceaux || []).forEach((m) => { [m.img && m.img.src, m.ov && m.ov.url].forEach((u) => { if (u) { const i = new Image(); i.src = u; } }); });
    const M = (F.morceaux && F.morceaux.meta) || {};
    if (M.titre) {
      if (M.titre.t) $('diapo-rideau-titre').textContent = M.titre.t;
      $('diapo-rideau-sous').textContent = M.titre.s || '';
      if (M.titre.ms) {
        /* une durée réglée dans l'atelier : on refait les deux minuteurs du lancement */
        F.minuteurs.forEach(clearTimeout); F.minuteurs = [];
        const r = $('diapo-rideau');
        minu(() => r.classList.remove('on'), M.titre.ms);
        minu(() => { F.raf = requestAnimationFrame(diapoImage); diapoDit(0); }, M.titre.ms + 1000);
      }
    }
  };

  /* ---------- la sortie : fondu au noir réglé, ou coupe ---------- */
  const fin = diapoFin;
  window.diapoFin = function () {
    const S = (F.morceaux && F.morceaux.meta && F.morceaux.meta.sortie) || null;
    const r = $('diapo-rideau');
    if (S) r.style.transition = S.coupe ? 'none' : `opacity ${S.ms || 1400}ms ease`;
    F.ovCourant = null; retireIncrust(1200);
    fin();
  };
}());
