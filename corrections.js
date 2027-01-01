/* ============================================================
   MNEMEDUCATION — corrections.js (v10, 22 déc. 2026 ; v10 : la phrase-réponse en tête de chaque correction (phrases.json) ; v9 : le numéro de chaque question (numeros.json) ; v8 : les changements de l'atelier des diaporamas (diaporamas.json) ; v7 : un énoncé corrigé dans l'atelier s'affiche tel quel, les images de l'atelier retrouvées aussi quand la question est reformulée, plus jamais deux fois la même image, images côte à côte sur ordinateur ; v6 : dans les quiz, les images vues dans les exercices ou les diaporamas ; v5 : la légende d'une image peut n'apparaître que dans la correction ; v4 : image dans la question OU dans la correction, lien Commons caché jusqu'à la réponse)
   Un seul fichier pour toutes les applications (MNEMOGRAM, MNEMORTHO, MNEMOTEXTES, MNEMOMATHS, MNEMOSCIENCES,
   MNEMOHISTOGEO). Il est chargé par chaque application juste après son programme (app.js).

   Pourquoi : Stéphane corrige les questions et les images dans l'« Atelier des questions » (mnemeducation.fr/atelier/),
   sans toucher au programme. L'atelier écrit ses changements dans un petit fichier, corrections.json, rangé dans le
   dossier de chaque application. Au démarrage, ce fichier-ci lit corrections.json et applique les changements :
   - une question modifiée (énoncé, bonne réponse, mauvaises réponses, explication, image) ;
   - une question supprimée ;
   - une question ajoutée à une série.
   Une question est reconnue par une « clé » calculée sur son texte d'origine (énoncé + bonne réponse) : si le programme
   change de place la question, la correction la retrouve quand même.

   Dans l'atelier, l'application est ouverte en coulisse avec « ?atelier=1 » : ce fichier n'applique alors rien,
   et donne seulement à l'atelier la liste de toutes les questions (MNEMO_CORRECTIONS.inventaire()).
   ============================================================ */
(function () {
  'use strict';
  const ATELIER = /[?&]atelier=1\b/.test(location.search);
  const ev = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };
  const net = (s) => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/&nbsp;|[  ]/g, ' ').replace(/\s+/g, ' ').trim();
  const plat = (s) => String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const hache = (s) => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); };

  /* --- Reconnaître une question, sous ses différentes formes --- */
  const estObjetQ = (o) => o && !Array.isArray(o) && typeof o.q === 'string' && (typeof o.r === 'string' || typeof o.r === 'number');
  const estTuple = (a) => Array.isArray(a) && a.length >= 3 && a.length <= 6 && typeof a[0] === 'string' && (typeof a[1] === 'string' || typeof a[1] === 'number')
    && Array.isArray(a[2]) && a[2].length > 0 && a[2].every((x) => typeof x === 'string' || typeof x === 'number');
  const estTexteImage = (o) => o && !Array.isArray(o) && typeof o.img === 'string' && (typeof o.texte === 'string' || typeof o.titre === 'string');
  const forme = (x) => (estObjetQ(x) ? 'objet' : estTuple(x) ? 'tuple' : estTexteImage(x) ? 'texte' : null);
  /* La clé : l'énoncé et la bonne réponse d'origine ; pour une question sur un texte (MNEMOTEXTES), aussi le titre du texte,
     car « Qui raconte cette histoire ? » revient dans beaucoup de textes. Calculée à la première rencontre, puis gardée. */
  const CLES = new WeakMap();
  function cleDe(x, ctx) {
    if (CLES.has(x)) return CLES.get(x);
    const f = forme(x), t = ctx ? `@${net(ctx)}` : '';
    const c = f === 'objet' ? `q${hache(`${net(x.q)}|${x.r}${t}`)}` : f === 'tuple' ? `q${hache(`${net(x[0])}|${x[1]}${t}`)}` : `t${hache(`${net(x.titre)}|${x.img}`)}`;
    CLES.set(x, c);
    return c;
  }
  const lire = (x) => {
    const f = forme(x);
    if (f === 'objet') return { q: x.q, r: x.r, f: Array.isArray(x.f) ? x.f.slice() : [], e: x.e || '', doc: Array.isArray(x.doc) ? x.doc.slice() : null, docOu: x.docOu || 'q', legOu: x.legOu || 'q', docs: Array.isArray(x.docs) && x.docs.length ? x.docs.map((d) => d.slice()) : null };
    if (f === 'tuple') return { q: x[0], r: x[1], f: x[2].slice(), e: typeof x[3] === 'string' ? x[3] : '' };
    return { titre: x.titre || '', img: x.img, leg: x.leg || '' };
  };

  /* --- Parcourir les données du programme à partir de quelques noms (QUIZ, B_ETATS, LECTURES…) --- */
  /* chaque racine est parcourue pour elle-même : une question rangée à deux endroits (TEXTES et LECTURES) est trouvée aux deux */
  function parcours(racines, visite) {
    for (const nom of racines) {
      const vu = new WeakSet();
      const pile = [[ev(nom), [nom], null, 0, '']];
      while (pile.length) {
        const [v, chemin, parent, prof, ctx0] = pile.pop();
        if (!v || typeof v !== 'object' || vu.has(v) || prof > 8) continue;
        if (typeof Node !== 'undefined' && v instanceof Node) continue;
        const proto = Object.getPrototypeOf(v);
        if (proto !== Object.prototype && proto !== Array.prototype && proto !== null) continue;
        if (!Array.isArray(v) && v.__copie === true) continue;   /* v7 : une « vue » d'une question de diaporama (quiz de cours ou de culture) : on corrige l'original */
        vu.add(v);
        const f = forme(v);
        if (f && f !== 'texte') { visite(v, chemin, parent, ctx0); continue; }
        if (f === 'texte') visite(v, chemin, parent, ctx0);
        /* le contexte : le titre du texte auquel appartiennent les questions qu'on trouvera plus bas */
        const ctx = !Array.isArray(v) && typeof v.titre === 'string' && (typeof v.texte === 'string' || Array.isArray(v.q)) ? v.titre : ctx0;
        if (Array.isArray(v)) { for (let i = v.length - 1; i >= 0; i -= 1) pile.push([v[i], [...chemin, i], v, prof + 1, ctx]); }
        else { const K = Object.keys(v); for (let i = K.length - 1; i >= 0; i -= 1) pile.push([v[K[i]], [...chemin, K[i]], v, prof + 1, ctx === ctx0 && K[i].length > 3 && !/^\d+$/.test(K[i]) ? K[i] : ctx]); }   /* une table rangée par titres ou par noms (« Le Horla » : […], chatbotte : […]) */
      }
    }
  }
  const resoudre = (chemin) => { let v = ev(chemin[0]); for (const k of chemin.slice(1)) { if (v == null) return undefined; v = v[k]; } return v; };

  /* --- Les images : une image de Wikimedia Commons, ou une image du dossier « images » de l'application --- */
  const nomImage = (f) => {   /* 1er janv. 2027 (Stéphane : une image copiée dans l'atelier puis collée restait « écrasée ») : une adresse complète
    de Commons (Special:FilePath, upload.wikimedia.org, File:…) ou d'une image d'une appli redevient un simple nom de fichier */
    f = String(f || ''); if (!/^https?:/i.test(f)) return f;
    const d = (x) => { try { return decodeURIComponent(x).replace(/_/g, ' '); } catch (e) { return x.replace(/_/g, ' '); } };
    let m = /Special:FilePath\/([^?#]+)/i.exec(f); if (m) return d(m[1]);
    m = /upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/i.exec(f); if (m) return d(m[1]);
    m = /upload\.wikimedia\.org\/wikipedia\/commons\/[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/i.exec(f); if (m) return d(m[1]);
    m = /commons\.wikimedia\.org\/wiki\/File:([^?#]+)/i.exec(f); if (m) return d(m[1]);
    m = /\/(?:gram|ortho|textes|maths|sciences|histogeo)\/(images\/[^?#]+)/i.exec(f); if (m) { try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; } }
    return f;
  };
  const urlImage = (f, l = 900) => (f = nomImage(f), /^https?:/i.test(f) ? f : /^images\//.test(f) ? f : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(String(f).replace(/ /g, '_'))}?width=${l}`);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  /* v3 : jusqu'à trois images par question (doc, puis docs), côte à côte */
  function figuresDocs(L) {
    L = (L || []).filter((d) => d && d[0]);
    return L.length === 1 ? figureDoc(L[0]) : `<div class="mnemo-images">${L.map(figureDoc).join('')}</div>`;
  }
  function imagesDe(x, figure) {
    const autres = (x.docs || []).filter((d) => d && d[0]);
    if (String(figure || '').includes('hg-doc')) return autres.length ? `<div class="mnemo-images">${figure}${autres.map(figureDoc).join('')}</div>` : figure;
    return figuresDocs([x.doc, ...autres]);
  }
  function figureDoc(doc) {
    const [f, leg] = doc;
    const credit = /^images\//.test(f) ? '' : ` <a class="hg-credit" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(String(f).replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
    return `<figure class="hg-doc"><img src="${urlImage(f)}" alt="${esc(net(leg))}" decoding="async" onerror="this.closest('figure').classList.add('hg-sans-image')" /><figcaption>${leg || ''}${credit}</figcaption></figure>`;
  }
  function ajouteStyle() {
    if (document.getElementById('mnemo-corrections-style')) return;
    const st = document.createElement('style');
    st.id = 'mnemo-corrections-style';
    st.textContent = `.hg-doc{margin:8px auto 2px;text-align:center}.hg-doc img{display:block;max-width:min(100%,620px);max-height:46vh;width:auto;height:auto;margin:0 auto;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.45)}
#nat-sentence .hg-credit:not(.mnemo-credit-visible){visibility:hidden}
#nat-sentence .mnemo-leg-correction:not(.mnemo-credit-visible){display:none}
.hg-doc figcaption{font-size:.82rem;color:rgba(244,241,230,.82);font-style:italic;margin-top:5px;line-height:1.3}.hg-doc .hg-credit{font-style:normal;font-size:.72rem;color:rgba(143,211,255,.85);text-decoration:underline;margin-left:4px;white-space:nowrap}
@media (min-width:0px){#nat-sentence .mnemo-cote{display:flex;gap:18px;justify-content:center;align-items:flex-start;margin:10px auto 2px;max-width:100%}#nat-sentence .mnemo-cote>*{flex:1 1 0;min-width:0;max-width:50%;margin:0;display:block}#nat-sentence .mnemo-cote svg{width:100%;height:auto;max-height:46vh}#nat-sentence .mnemo-cote .hg-doc img{max-width:100%}#nat-sentence .mnemo-cote{align-items:center}#nat-sentence .mnemo-cote>*{flex:0 1 auto}#nat-sentence .mnemo-cote svg{height:28vh;width:auto;max-height:none;max-width:100%}#nat-sentence .mnemo-cote .hg-doc img{max-height:28vh;width:auto;max-width:100%;margin:0 auto;display:block}#nat-sentence .mnemo-cote .mm-figure img{max-height:28vh;width:auto;max-width:100%}}
.mnemo-images{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-start;margin:8px auto 2px}.mnemo-images .hg-doc{flex:1 1 180px;max-width:340px;margin:0}.mnemo-images .hg-doc img{max-height:30vh}.hg-doc.hg-sans-image img{display:none}@media (max-width:900px){.hg-doc img{max-height:34vh}}@media (max-width:700px){.hg-doc img{max-height:26vh}#nat-sentence .mnemo-cote svg{max-height:26vh}.hg-doc figcaption{font-size:.74rem}}`;
    document.head.appendChild(st);
  }
  /* une image locale passée par un programme qui ne connaît que Commons (« Special:FilePath/images%2F… ») : on la remet sur le bon chemin */
  function surveilleImagesLocales() {
    const repare = (img) => { const m = /Special:FilePath\/images(?:%2F|\/)([^?#]+)/i.exec(img.getAttribute('src') || ''); if (m) { img.setAttribute('src', `images/${decodeURIComponent(m[1])}`); img.closest('figure')?.querySelector('.hg-credit')?.remove(); } };
    document.querySelectorAll('img[src*="Special:FilePath/images"]').forEach(repare);
    new MutationObserver((L) => L.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType !== 1) return; if (n.tagName === 'IMG') repare(n); else n.querySelectorAll?.('img[src*="Special:FilePath/images"]').forEach(repare); })))
      .observe(document.body || document.documentElement, { childList: true, subtree: true });
  }
  /* les programmes qui ne savaient pas montrer une image sous une question : on leur apprend */
  function brancheImages() {
    ajouteStyle();
    if (typeof depuisBanque === 'function' && !depuisBanque.__mnemo) {
      const avant = depuisBanque;
      const apres = function (x) { const q = avant.apply(this, arguments); if (x && Array.isArray(x.doc) && q) q.figure = imagesDe(x, q.figure); return q; };
      apres.__mnemo = true;
      try { depuisBanque = apres; } catch (e) { /* pas modifiable : tant pis, l'image ne s'affichera pas ici */ }
    }
    if (typeof questionsQuiz === 'function' && !questionsQuiz.__mnemo) {
      const avant = questionsQuiz;
      const apres = function (cle) {
        const L = avant.apply(this, arguments);
        const B = ((ev('QUIZ') || {})[cle] || []).filter((x) => x && Array.isArray(x.doc));
        if (B.length && Array.isArray(L)) L.forEach((q) => {
          const t = net(q.enonce).replace(/…/g, '');
          /* v19 : la question la plus longue qui colle vraiment (au moins 15 lettres), et pas la première venue :
             un texte court contenu dans un autre énoncé attachait l'image d'une autre question */
          let x = null, lx = 0;
          B.forEach((y) => { const k = net(y.q).replace(/…/g, '').trim().slice(0, 70); if (k.length >= 15 && k.length > lx && t.includes(k)) { x = y; lx = k.length; } });
          if (x) q.figure = imagesDe(x, q.figure);
        });
        return L;
      };
      apres.__mnemo = true;
      try { questionsQuiz = apres; } catch (e) {}
    }
  }

  /* --- Écrire une correction dans une question --- */
  const TEXTES_ATELIER = new Set();
  window.MNEMO_TEXTES_ATELIER = TEXTES_ATELIER;
  const ENONCES0 = {}; window.MNEMO_ENONCES0 = ENONCES0;
  function ecrit(x, m) {
    const f = forme(x);
    if ('q' in m && m.q) TEXTES_ATELIER.add(plat(m.q));   /* v7 : un énoncé réécrit par Stéphane ne sera plus reformulé par l'application */
    /* 29 déc. 2026 : l'énoncé d'origine, pour retrouver ce qui lui est attaché par son texte (la suite de la correction, approfondi.json) */
    if ('q' in m && m.q) { const avant = f === 'objet' ? x.q : f === 'tuple' ? x[0] : ''; if (avant && plat(avant) !== plat(m.q)) ENONCES0[plat(m.q)] = plat(avant); }
    if (f === 'objet') {
      if ('q' in m) x.q = m.q; if ('r' in m) x.r = m.r; if ('f' in m) x.f = m.f.slice(); if ('e' in m) x.e = m.e;
      if ('doc' in m) { if (m.doc) x.doc = m.doc.slice(); else delete x.doc; }
      if ('docOu' in m) x.docOu = m.docOu;
      if ('legOu' in m) x.legOu = m.legOu;
      if ('docs' in m) { if (m.docs && m.docs.length) x.docs = m.docs.map((d) => d.slice()); else delete x.docs; }
      if ('lieu' in m) { if (Array.isArray(m.lieu)) x.lieu = m.lieu.slice(); else delete x.lieu; }   /* v19 : la carte choisie dans l'atelier (liste vide = pas de carte) */
      poseImagesDeuxZones(x, m);
      placeImage(x);
    } else if (f === 'tuple') {
      if ('q' in m) x[0] = m.q; if ('r' in m) x[1] = m.r; if ('f' in m) x[2] = m.f.slice(); if ('e' in m) x[3] = m.e;
    } else if (f === 'texte') {
      if ('img' in m) x.img = m.img; if ('leg' in m) x.leg = m.leg;
    }
  }
  function nouvelleQuestion(a, formeVoulue) {
    if (formeVoulue === 'tuple') return [a.q, a.r, (a.f || []).slice(), a.e || ''];
    const o = { q: a.q, r: a.r, f: (a.f || []).slice(), e: a.e || '' };
    if (a.doc) o.doc = a.doc.slice();
    if (a.docOu) o.docOu = a.docOu;
    if (a.legOu) o.legOu = a.legOu;
    if (a.docs && a.docs.length) o.docs = a.docs.map((d) => d.slice());
    poseImagesDeuxZones(o, a);
    placeImage(o);
    return o;
  }
  /* v2 : où montrer l'image d'une question (choisi dans l'atelier) : « q » dans la question (comme avant),
     « c » seulement dans la correction, « qc » dans les deux. Une image réservée à la correction est retirée de la
     question (le programme ne la voit plus) et gardée dans IMAGES_CORRECTION, retrouvée ensuite par le texte de l'énoncé. */
  const IMAGES_CORRECTION = [];
  /* v24 (25 déc. 2026, Stéphane : « dans la question, je veux telle image ; dans la correction, je veux telle image ») :
     l'atelier pose désormais deux listes séparées. imgQ : les images montrées avec la question (trois au plus, côte à côte) ;
     imgC : les images ajoutées à la correction. Les anciennes corrections (doc, docs, docOu) restent lues comme avant. */
  function poseImagesDeuxZones(x, m) {
    if (!m || !(Array.isArray(m.imgQ) || Array.isArray(m.imgC))) return;
    const Q = (m.imgQ || []).filter((d) => d && d[0]).map((d) => d.slice()), C = (m.imgC || []).filter((d) => d && d[0]).map((d) => d.slice());
    delete x.doc; delete x.docs; delete x.docCorrection; delete x.__legCachee;
    if (Q.length) { x.doc = Q[0]; if (Q.length > 1) x.docs = Q.slice(1, 3); x.docOu = 'q'; } else delete x.docOu;
    x.imgC = C;
    if (!Q.length && C.length) IMAGES_CORRECTION.push({ t: net(x.q || x.enonce || '').replace(/…/g, '').trim().slice(0, 70), p: plat(x.q || x.enonce || ''), src: x.q || x.enonce || '', docs: C });
  }
  function placeImage(x) {
    if (!x || !Array.isArray(x.doc) || !x.doc[0]) return;
    if (Array.isArray(x.imgC)) {   /* v24 : les deux listes de l'atelier */
      const Q = [x.doc, ...(x.docs || [])].map((d) => d.slice());
      IMAGES_CORRECTION.push({ t: net(x.q || x.enonce || '').replace(/…/g, '').trim().slice(0, 70), p: plat(x.q || x.enonce || ''), src: x.q || x.enonce || '', docs: [...x.imgC, ...Q] });
      if (x.legOu === 'c' && !x.__legCachee) { const cache = (d) => (d && d[1] ? [d[0], `<span class="mnemo-leg-correction">${d[1]}</span>`] : d); x.doc = cache(x.doc); if (x.docs) x.docs = x.docs.map(cache); x.__legCachee = true; }
      return;
    }
    /* 16 déc. 2026 : « dans la question et la correction » n'existe plus (Stéphane : l'image donnait la réponse) → correction seule */
    const ou = x.docOu === 'qc' ? 'c' : (x.docOu || 'q'), toutes = [x.doc, ...(x.docs || [])].map((d) => d.slice());
    /* 16 déc. 2026 (Stéphane) : toute image posée dans l'atelier, même « dans la question », est aussi retenue par le texte
       de l'énoncé : quand la même question revient dans un quiz de cours (ou de culture), l'image apparaît dans sa correction.
       Il n'y a pas à la poser une deuxième fois. */
    IMAGES_CORRECTION.push({ t: net(x.q || x.enonce || '').replace(/…/g, '').trim().slice(0, 70), p: plat(x.q || x.enonce || ''), src: x.q || x.enonce || '', docs: toutes });
    if (!ou.includes('q')) { x.docCorrection = toutes; delete x.doc; delete x.docs; }
    /* v5 (17 déc. 2026, demande de Stéphane) : quand l'image est dans la question et que sa légende dit ce qu'on demande
       (« Quel est ce monument ? »), la légende est cachée pendant la question et n'apparaît qu'avec la correction. */
    else if (x.legOu === 'c' && !x.__legCachee) {
      const cache = (d) => (d && d[1] ? [d[0], `<span class="mnemo-leg-correction">${d[1]}</span>`] : d);
      x.doc = cache(x.doc); if (x.docs) x.docs = x.docs.map(cache); x.__legCachee = true;
    }
  }
  /* 16 déc. 2026 : pendant la question, le lien « Wikimedia Commons » d'une image est caché (sa page dit souvent le nom
     du lieu : « Marseille »…, ce qui donnerait la réponse). Il apparaît avec la correction. */
  function montreCredits() { document.querySelectorAll('#nat-sentence .hg-credit, #nat-sentence .mnemo-leg-correction').forEach((a) => a.classList.add('mnemo-credit-visible')); }
  /* v7 (21 déc. 2026, demande de Stéphane) : JAMAIS DEUX FOIS LA MÊME IMAGE, ET LES IMAGES CÔTE À CÔTE.
     Quand Stéphane a reposé dans l'atelier une image que le programme montrait déjà (la Vague de Courbet, le Sacre
     de Napoléon), la deuxième est retirée : même fichier, ou même légende. Sur ordinateur, une carte et une photo
     qui se suivent sous la correction se mettent côte à côte, au lieu de l'une sous l'autre. */
  const cleFichier = (src) => { let f = String(src || ''); try { f = decodeURIComponent(f); } catch (e) {} f = f.split('?')[0].split('/').pop().replace(/^\d+px-/, ''); return plat(f.replace(/\.(jpe?g|png|gif|tiff?|webp|svg)$/i, '')); };
  function rangeImages(zone) {
    if (!zone) return;
    const vus = [];
    zone.querySelectorAll('figure.hg-doc').forEach((fig) => {
      const img = fig.querySelector('img'); if (!img) return;
      const k = cleFichier(img.getAttribute('src')), l = plat(fig.querySelector('figcaption')?.textContent.replace(/Wikimedia Commons/g, '') || '');
      const double = vus.some((v) => (k && v.k === k) || (l.length >= 15 && v.l.length >= 15 && (v.l === l || v.l.includes(l) || l.includes(v.l))));
      if (double) { const boite = fig.parentElement; fig.remove(); if (boite && boite.classList.contains('mnemo-images') && !boite.children.length) boite.remove(); }
      else vus.push({ k, l });
    });
    /* v21 (23 déc. 2026, Stéphane, sur tablette) : une photo dont l'image sert déjà de couverture à la jaquette du livre juste
       au-dessus est en double : on la retire (moins de défilement, et pas deux fois la même image) */
    { const nom = (u) => { try { return decodeURIComponent(String(u || '')).replace(/^.*(FilePath\/|\/)/, '').replace(/[?#].*$/, '').replace(/_/g, ' ').toLowerCase(); } catch (e) { return ''; } };
      const jaq = [...zone.querySelectorAll('.hg-jaquette, .mj-bloc')].map((j) => { try { return decodeURIComponent(j.innerHTML).replace(/_/g, ' ').toLowerCase(); } catch (e) { return j.innerHTML.replace(/_/g, ' ').toLowerCase(); } }).join(' ');
      if (jaq) zone.querySelectorAll('figure.hg-doc').forEach((fig) => { if (fig.closest('.hg-jaquette, .mj-bloc')) return; const im = fig.querySelector('img'); const n = im && nom(im.getAttribute('src')); if (n && n.length > 6 && jaq.includes(n)) fig.remove(); }); }
    /* v24 (25 déc. 2026, Stéphane, Massalia : « deux cartes qui se superposent, qui n'ont pas lieu de se superposer ») : quand la
       correction ajoute sa carte, la carte montrée avec la question n'est pas répétée à côté : la carte de la correction suffit. */
    if (zone.querySelector(':scope > .mm-explic-tableau')) {
      const cartes = [...zone.querySelectorAll('.hg-carte svg, .hg-lieu-correction svg')].filter((sv) => !sv.parentElement.closest('svg'));
      const deQ = cartes.filter((sv) => sv.dataset.mnemoZone === 'q'), deC = cartes.filter((sv) => sv.dataset.mnemoZone !== 'q');
      if (deQ.length && deC.length) deQ.forEach((sv) => { const el = sv.closest('.hg-carte') || sv.closest('figure') || sv, boite = el.parentElement; el.remove(); if (boite && boite !== zone && /mnemo-images|mnemo-cote|mm-figure/.test(boite.className) && !boite.querySelector('img, svg')) boite.remove(); });
    }
    /* v23 (25 déc. 2026, Stéphane, « Les Ambassadeurs » : « quand un tableau figure dans la question, ce n'est pas la peine qu'on le
       voie en double avec la correction ; il suffit de remettre la correction au-dessus de la première image ») : si l'œuvre montrée
       avec la question revient dans la correction (même fichier, ou une légende qui cite la même œuvre et le même peintre, même
       écrite autrement), la deuxième est retirée et l'image de la question descend sous le texte de la correction. */
    { const ex = zone.querySelector(':scope > .mm-explic-tableau');
      if (ex) {
        const VIDES = new Set(['tableau', 'musee', 'museum', 'national', 'gallery', 'wikimedia', 'commons', 'jeune', 'vieux', 'portrait', 'peinture', 'fresque', 'vers', 'siecle', 'paris', 'londres', 'louvre']);
        const mots = (fig) => new Set(plat(fig.querySelector('figcaption')?.textContent || '').split(/\s+/).filter((m) => m.length >= 5 && !VIDES.has(m) && !/^\d+$/.test(m)));
        const avecImg = (el) => el.matches('figure, .mm-figure') && !el.matches('.hg-lieu-correction') && el.querySelector('img');
        const enfantsZ = [...zone.children], i = enfantsZ.indexOf(ex);
        const avant = enfantsZ.slice(0, i).filter(avecImg);
        const apres = [...zone.querySelectorAll('figure')].filter((f) => (ex.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING) && !ex.contains(f) && f.querySelector('img') && !f.closest('.hg-lieu-correction, .hg-jaquette, .mj-bloc'));
        avant.forEach((q) => {
          const fq = q.matches('figure') ? q : q.querySelector('figure') || q, kq = cleFichier(q.querySelector('img').getAttribute('src')), mq = mots(fq);
          const jumelle = apres.find((f) => f.isConnected && (cleFichier(f.querySelector('img').getAttribute('src')) === kq || [...mots(f)].filter((m) => mq.has(m)).length >= 2));
          if (!jumelle) return;
          const boite = jumelle.parentElement; jumelle.replaceWith(q);
          if (boite && boite !== zone && boite.classList.contains('mnemo-images') && !boite.querySelector('img')) boite.remove();
        });
      } }
    const estImage = (el) => el && el.nodeType === 1 && !el.classList.contains('mnemo-cote') && (el.matches('figure.hg-doc, .mnemo-images, .mm-figure.hg-lieu-correction, .mnemo-img-correction, .mm-figure') && !!el.querySelector('img, svg'));
    /* v18 (23 déc. 2026, Stéphane, « Les Ambassadeurs » : « la carte et le tableau doivent être côte à côte ») : quand la correction
       ajoute la carte du lieu et que l'image de la question est restée au-dessus, l'image descend à côté de la carte. */
    if (zone.querySelector(':scope > .mm-explic-tableau')) {
      const carte = zone.querySelector(':scope > .mm-figure.hg-lieu-correction');
      const img = [...zone.children].find((el) => el !== carte && el.matches('.mm-figure:not(.hg-lieu-correction), figure.hg-doc, .mnemo-images') && el.querySelector('img'));
      if (carte && img && carte.compareDocumentPosition(img) & Node.DOCUMENT_POSITION_PRECEDING) zone.insertBefore(img, carte);
    }
    const enfants = [...zone.children];
    for (let i = 0; i < enfants.length; i += 1) {
      if (!estImage(enfants[i])) continue;
      let j = i; while (j + 1 < enfants.length && estImage(enfants[j + 1])) j += 1;
      if (j > i) {
        const boite = document.createElement('div'); boite.className = 'mnemo-cote';
        zone.insertBefore(boite, enfants[i]);
        for (let k = i; k <= j; k += 1) boite.appendChild(enfants[k]);
      }
      i = j;
    }
  }
  window.MNEMO_RANGE_IMAGES = rangeImages;
  /* v13 (22 déc. 2026, demande de Stéphane) : ENLEVER UNE IMAGE QUE LE PROGRAMME MONTRE. Dans l'atelier, sous « Ce que l'élève
     voit », chaque image (photo, carte, frise, jaquette) a un bouton « Enlever ». La question garde alors la liste des images
     enlevées (sansImages) ; ici, après la question et après la correction, ces images sont retirées du tableau.
     Chaque image a un nom stable : « f:nom du fichier » pour une photo, « carte », « frise », « dessin », « jaquette ». */
  const SANS_IMAGES = {};
  function imagesDeZone(zone) {
    const L = [];
    if (!zone) return L;
    zone.querySelectorAll('.hg-jaquette, .mj-bloc').forEach((el) => { if (!el.parentElement.closest('.hg-jaquette, .mj-bloc')) L.push({ id: 'jaquette', el: el.closest('.hg-jaquette') || el, z: el.dataset.mnemoZone === 'q' ? 'q' : 'c' }); });
    zone.querySelectorAll('svg').forEach((sv) => {
      if (sv.parentElement && sv.parentElement.closest('svg')) return;
      if (sv.closest('.hg-jaquette, .mj-bloc, button')) return;
      const bb = sv.getBoundingClientRect(); if (bb.width && bb.width < 60) return;
      const id = sv.closest('.hg-frise') ? 'frise' : sv.closest('.hg-carte, .hg-lieu-correction') ? 'carte' : 'dessin';
      L.push({ id, el: sv.closest('.mm-figure, figure') || sv, z: sv.dataset.mnemoZone === 'q' ? 'q' : 'c' });
    });
    zone.querySelectorAll('img').forEach((im) => {
      if (im.closest('.hg-jaquette, .mj-bloc')) return;
      const k = cleFichier(im.getAttribute('src')); if (!k) return;
      L.push({ id: `f:${k}`, el: im.closest('figure') || im, z: im.dataset.mnemoZone === 'q' ? 'q' : 'c' });
    });
    return L;
  }
  window.MNEMO_IMAGES_DE = imagesDeZone;
  window.MNEMO_ID_FICHIER = (f) => `f:${cleFichier(f)}`;
  async function cleCourante() {
    const g = ev('game'), q = g && g.questions && g.questions[g.index];
    if (!q) return null;
    const L = await indexRefs();
    const t = ` ${plat(q.enonce || q.q || '')} `, r = plat(q.bonne ?? q.rep ?? '');
    let best = null, lg = 0;
    L.forEach((x) => { if (x.r !== r) return; [x.p, x.pi].forEach((p) => { if (p && p.length >= 8 && p.length > lg && t.includes(` ${p} `)) { best = x; lg = p.length; } }); });
    return best ? { c: best.c, q } : null;
  }
  window.MNEMO_CLE_COURANTE = cleCourante;
  async function enleveImages() {
    if (window.__mnemoSansEnlever) return;   /* 1er janv. 2027 : l'atelier lit tout ce que le programme montre, même ce qui est enlevé */
    if (!Object.keys(SANS_IMAGES).length) return;
    const k = await cleCourante(); if (!k) return;
    const sans = SANS_IMAGES[k.c]; if (!sans) return;
    const g = ev('game'); if (!g || g.questions[g.index] !== k.q) return;
    const zone = document.getElementById('nat-sentence');
    imagesDeZone(zone).forEach(({ id, el, z }) => {
      if (!(sans.includes(id) || sans.includes(`${z}:${id}`)) || !el.isConnected) return;   /* v24 : « q:carte » n'enlève que la carte de la question, « c:carte » celle de la correction */
      const boite = el.parentElement; el.remove();
      if (boite && boite !== zone && /mnemo-images|mnemo-cote|mm-figure/.test(boite.className) && !boite.querySelector('img, svg')) boite.remove();
    });
  }

  /* v7 : l'image posée dans l'atelier est retrouvée même quand l'application reformule la question
     (« est-ce que » au lieu de l'inversion, nom du personnage ajouté devant dans un quiz de culture) */
  function imageAtelierDe(enonce) {
    const t = ` ${plat(enonce)} `;
    const sansInv = (u) => { try { return window.sansInversionQuestion ? window.sansInversionQuestion(u) : u; } catch (e) { return u; } };
    return IMAGES_CORRECTION.find((y) => {
      if (!y.p || y.p.length < 12) return false;
      if (t.includes(` ${y.p} `)) return true;
      if (y.pi === undefined) y.pi = plat(sansInv(y.src || '')) || null;
      return !!(y.pi && y.pi.length >= 12 && t.includes(` ${y.pi} `));
    }) || null;
  }
  window.MNEMO_IMAGE_ATELIER = imageAtelierDe;   /* v12 : pour savoir si une question a déjà une image posée dans l'atelier (jaquettes) */
  /* v7 (21 déc. 2026, demande de Stéphane) : LA RÉF. DE LA QUESTION. Quand la case « Montrer les réf. dans les applis »
     est cochée dans l'atelier (dans ce même navigateur), l'application écrit la réf. de chaque question à côté de
     « Question 3 / 10 » : on la tape dans la recherche de l'atelier pour retrouver la question tout de suite.
     Les élèves ne la voient jamais (la case n'existe que dans l'atelier). */
  let INDEX_REFS = null, enCours = null;
  const refsVoulues = () => { try { return localStorage.getItem('mnemo-refs') === '1'; } catch (e) { return false; } };
  async function indexRefs() {
    if (INDEX_REFS) return INDEX_REFS;
    if (!enCours) enCours = (async () => {
      const src = await sourcesDuProgramme();
      const noms = [...new Set([...src.matchAll(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm)].map((m) => m[1]))];
      const sansInv = (u) => { try { return window.sansInversionQuestion ? window.sansInversionQuestion(u) : u; } catch (e) { return u; } };
      const L = [];
      parcours(noms, (x, chemin, parent, ctx) => {
        if (chemin.length < 2) return;
        const f = forme(x); if (f === 'texte') return;
        const q = f === 'objet' ? x.q : x[0], r = f === 'objet' ? x.r : x[1];
        L.push({ c: cleDe(x, ctx), p: plat(q), pi: plat(sansInv(q)), r: plat(r) });
      });
      INDEX_REFS = L; return L;
    })();
    return enCours;
  }
  let NUMEROS = null;
  const numeros = () => NUMEROS || (NUMEROS = fetch('numeros.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).catch(() => null).then((d) => d || { lettre: '', n: {} }));
  async function montreRef() {
    if (!refsVoulues()) return;
    const g = ev('game'), q = g && g.questions && g.questions[g.index], lab = document.getElementById('nat-progress-label');
    if (!q || !lab) return;
    const L = await indexRefs();
    const t = ` ${plat(q.enonce || q.q || '')} `, r = plat(q.bonne ?? q.rep ?? '');
    let best = null, lg = 0;
    L.forEach((x) => { if (x.r !== r) return; [x.p, x.pi].forEach((p) => { if (p && p.length >= 8 && p.length > lg && t.includes(` ${p} `)) { best = x; lg = p.length; } }); });
    if (g.questions[g.index] !== q) return;
    lab.querySelector('.mnemo-ref')?.remove();
    /* v9 (22 déc. 2026) : le NUMÉRO de la question (numeros.json, le même que dans l'atelier), sinon l'ancienne réf. */
    const N = await numeros(), k = best && N.n[best.c];
    if (g.questions[g.index] !== q) return;
    lab.querySelector('.mnemo-ref')?.remove();
    lab.insertAdjacentHTML('beforeend', `<span class="mnemo-ref" style="font-family:monospace;font-size:.8em;opacity:.7;margin-left:8px">${best ? (k ? `n° ${N.lettre}${k}` : `réf. ${best.c.replace(/^q/, '')}`) : 'n° — (question fabriquée)'}</span>`);
  }
  function brancheCorrection() {
    ajouteStyle();
    if (typeof repondu !== 'function' || repondu.__mnemoCorr) return;
    const avant = repondu;
    const apres = function () {
      const r = avant.apply(this, arguments);
      try { montreCredits(); } catch (e) {}
      try {
        const g = ev('game'), q = g && g.questions && g.questions[g.index], zone = document.getElementById('nat-sentence');
        if (!q || !zone || zone.querySelector('.mnemo-img-correction')) return r;
        const t = net(q.enonce || q.q || '').replace(/…/g, '');
        const x = imageAtelierDe(q.enonce || q.q || '');
        /* pas deux fois la même image : si la question la montre déjà (exercice où elle est « dans la question »), rien de plus */
        const dejaLa = (d) => { const f = String(d[0] || ''); return f && [f, f.replace(/ /g, '_'), encodeURIComponent(f.replace(/ /g, '_'))].some((v) => zone.innerHTML.includes(v)); };
        const manque = x ? x.docs.filter((d) => !dejaLa(d)) : [];   /* v24 : seulement les images qui ne sont pas déjà au tableau */
        /* 31 déc. 2026 (Stéphane, T1503 : « le portrait de Flaubert n'apparaît pas, ni la page de titre que j'ai ajoutée ») : comme
           l'atelier l'annonce, une image posée dans l'atelier S'AJOUTE à celles que le programme montre (le portrait de l'écrivain) ;
           elle ne les remplace plus. Les images du programme viennent d'abord, puis celles de l'atelier. */
        ajouteImagesVues(zone, q.enonce || q.q || '', q.bonne ?? q.rep);
        if (x && manque.length) { const reste = manque.filter((d) => !dejaLa(d)); if (reste.length) { zone.insertAdjacentHTML('beforeend', figuresDocs(reste)); zone.lastElementChild.classList.add('mnemo-img-correction'); montreCredits(); } }
      } catch (e) {}
      try { rangeImages(document.getElementById('nat-sentence')); } catch (e) {}
      enleveImages().catch(() => {});
      return r;
    };
    apres.__mnemoCorr = true;
    try { repondu = apres; } catch (e) {}
    /* v7 : deux fois la même image dans la question elle-même : on en retire une */
    if (typeof showQuestion === 'function' && !showQuestion.__mnemoCorr) {
      const sq = showQuestion;
      const sq2 = function () { const r = sq.apply(this, arguments); try { document.getElementById('nat-sentence')?.querySelectorAll('svg, img, .hg-jaquette, .mj-bloc').forEach((el) => { el.dataset.mnemoZone = 'q'; }); } catch (e) {} try { rangeImages(document.getElementById('nat-sentence')); } catch (e) {} try { montreRef(); } catch (e) {} enleveImages().catch(() => {}); return r; };
      sq2.__mnemoCorr = true;
      try { showQuestion = sq2; } catch (e) {}
    }
  }
  /* v6 (18 déc. 2026, demande de Stéphane) : DANS LES QUIZ, LES MÊMES IMAGES QUE DANS LES EXERCICES.
     Quiz de cours, quiz sur le bilan, quiz de culture : la correction montre l'image que l'enfant a vue avec la même notion
     dans les exercices (pour un personnage, une œuvre, un métier : une image de son diaporama).
     La liste est préparée à l'avance dans images-quiz.json, dans le dossier de chaque application :
     { q : le texte de la question, qi : le même sans inversion du sujet, r : la bonne réponse, d : [[image, légende]] }.
     L'image va toujours dans la correction : dans la question, elle pourrait donner la réponse. */
  let IMAGES_VUES = [];
  function imageVueDe(enonce, bonne) {
    if (!IMAGES_VUES.length) return null;
    const t = ` ${plat(enonce)} `, r = plat(bonne);
    /* 30 déc. 2026 (Stéphane, T1505) : la bonne réponse a pu être réécrite en phrase dans l'atelier (« Il a vécu et écrit à
       Croisset… » au lieu de « à Croisset… ») : la réponse de la liste peut être contenue dans la nouvelle, ou l'inverse */
    const memeRep = (x) => !x.r || x.r === r || (x.r.length >= 3 && ` ${r} `.includes(` ${x.r} `)) || (r.length >= 3 && ` ${x.r} `.includes(` ${r} `));
    /* 31 déc. 2026 (T1503) : la liste a été notée quand la question disait « Pourquoi est-ce que Flaubert a été… » ; l'appli
       écrit maintenant « Pourquoi Flaubert a-t-il été… ». Les deux formes se reconnaissent : mêmes mots, à « est-ce que »
       et « -t-il » près. */
    const mots = (u) => u.split(/\s+/).filter(Boolean);
    const LIENS = new Set(['est', 'ce', 'que', 'qu', 't', 'il', 'elle', 'on', 'ils', 'elles']);
    const tm = mots(t).filter((m) => !LIENS.has(m)).join(' ');
    const memeQ = (x) => { if (!x.q || x.q.length < 10) return false; if (t.includes(` ${x.q} `)) return true; const xm = mots(x.q).filter((m) => !LIENS.has(m)).join(' '); return xm.length >= 12 && ` ${tm} `.includes(` ${xm} `); };
    return IMAGES_VUES.find((x) => memeRep(x) && (memeQ(x) || (x.qi && t.includes(` ${x.qi} `)))) || null;
  }
  function figureVue([f, leg]) {
    if (!/^https?:/.test(f)) return figureDoc([f, leg]);
    const m = /\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/.exec(f) || /Special:FilePath\/([^?#]+)/.exec(f);
    const credit = m ? ` <a class="hg-credit" href="https://commons.wikimedia.org/wiki/File:${m[1]}" target="_blank" rel="noopener">Wikimedia Commons</a>` : '';
    return `<figure class="hg-doc"><img src="${esc(f)}" alt="${esc(net(leg))}" decoding="async" onerror="this.closest('figure').classList.add('hg-sans-image')" /><figcaption>${leg || ''}${credit}</figcaption></figure>`;
  }
  function ajouteImagesVues(zone, enonce, bonne) {
    if (!zone || zone.querySelector('.mnemo-img-vue')) return;
    /* v7 : s'il y a déjà une photo (posée dans l'atelier, ou par le programme), on n'en ajoute pas une autre :
       c'est souvent la même œuvre, dans une autre reproduction (le Sacre de Napoléon deux fois) */
    if ([...zone.querySelectorAll('img')].some((i) => !/\.svg(\?|$)|^data:/i.test(i.getAttribute('src') || ''))) return;
    const x = imageVueDe(enonce, bonne); if (!x) return;
    const nom = (f) => decodeURIComponent(String(f).split('/').pop().split('?')[0]).replace(/_/g, ' ');
    const deja = new Set([...zone.querySelectorAll('img')].map((i) => nom(i.getAttribute('src') || '')));
    const L = x.d.filter((d) => d && d[0] && !deja.has(nom(/^https?:/.test(d[0]) ? d[0] : String(d[0]).replace(/ /g, '_'))));
    if (!L.length) return;
    zone.insertAdjacentHTML('beforeend', L.length === 1 ? figureVue(L[0]) : `<div class="mnemo-images">${L.map(figureVue).join('')}</div>`);
    zone.lastElementChild.classList.add('mnemo-img-correction', 'mnemo-img-vue'); montreCredits();
  }
  /* MNEMOGRAM : les questions d'un diaporama (et son quiz de culture) se posent dans une petite fenêtre à part */
  function brancheDiapoQuiz() {
    if (typeof diapoQuizRepond !== 'function' || diapoQuizRepond.__mnemoVue) return;
    const avant = diapoQuizRepond;
    const apres = function () {
      const r = avant.apply(this, arguments);
      try {
        const dq = ev('diapoQ'), q = dq && dq.L && dq.L[dq.i], corps = document.getElementById('dq-corps');
        if (q && corps && corps.querySelector('.dq-suite')) {
          const z = document.createElement('div'); z.className = 'dq-images';
          corps.insertBefore(z, corps.querySelector('.dq-suite'));
          ajouteImagesVues(z, q.q, q.r);
          /* 1er janv. 2027 (Stéphane, G48 : « dans MNEMOGRAM, je n'ai pas la possibilité de mettre des images ») : les images
             posées dans l'atelier s'affichent aussi avec la correction des questions des diaporamas de MNEMOGRAM */
          try { const x = imageAtelierDe(q.q || ''); if (x && x.docs && x.docs.length) { const deja = z.innerHTML; const L = x.docs.filter((d) => d && d[0] && !deja.includes(String(d[0]).replace(/ /g, '_')) && !deja.includes(String(d[0]))); if (L.length) { z.insertAdjacentHTML('beforeend', figuresDocs(L)); montreCredits(); } } } catch (e) {}
          if (!z.children.length) z.remove();
        }
      } catch (e) {}
      return r;
    };
    apres.__mnemoVue = true;
    try { diapoQuizRepond = apres; } catch (e) {}
  }
  function applique(C) {
    const modifs = C.modifs || {};
    Object.keys(modifs).forEach((k) => { if (Array.isArray(modifs[k].sansImages) && modifs[k].sansImages.length) SANS_IMAGES[k] = modifs[k].sansImages; });
    const asupprimer = [];
    let n = 0;
    const faits = new WeakSet();
    if (Object.keys(modifs).length) parcours(C.racines || [], (x, chemin, parent, ctx) => {
      const m = modifs[cleDe(x, ctx)];
      if (!m) return;
      if (m.supprime) { if (Array.isArray(parent)) asupprimer.push([parent, x]); return; }
      if (faits.has(x)) return;
      faits.add(x); ecrit(x, m); n += 1;
    });
    asupprimer.forEach(([p, x]) => { const i = p.indexOf(x); if (i >= 0) { p.splice(i, 1); n += 1; } });
    (C.ajouts || []).forEach((a) => {
      const B = resoudre(a.conteneur || []);
      if (Array.isArray(B) && a.q && a.r !== undefined && a.r !== '') { B.push(nouvelleQuestion(a, a.forme)); n += 1; }
    });
    return n;
  }

  /* v10 (22 déc. 2026, demande de Stéphane) : LA PHRASE-RÉPONSE. « On reproche aux élèves de répondre par un morceau de
     phrase » : chaque correction commence donc par une vraie phrase qui reprend la question (« Vercingétorix a combattu
     contre <strong>Jules César</strong>. »), puis vient l'explication. Les phrases sont dans phrases.json, à côté de
     l'application : { clé de la question : { p: la phrase, e: '-' si l'ancienne explication ne fait que la répéter } }.
     Une explication réécrite par Stéphane dans l'atelier passe avant : on n'y touche pas. */
  async function appliquePhrases(C) {
    let P = null;
    try { const r = await fetch('phrases.json', { cache: 'no-cache' }); if (r.ok) P = await r.json(); } catch (e) {}
    const modifs = (C && C.modifs) || {};
    const src = await sourcesDuProgramme();
    const noms = [...new Set([...src.matchAll(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm)].map((m) => m[1]))];
    /* v11 (22 déc. 2026) : une question écrite dans le programme peut, elle aussi, réserver ses images à la correction
       (docOu: 'c', comme dans l'atelier) ; elle peut en avoir plusieurs (docs). Exemple : la Gaule devenue romaine,
       avec le théâtre d'Orange, les thermes de Lutèce et un forum. */
    const places = new WeakSet();
    parcours(noms, (x) => {
      if (forme(x) !== 'objet' || places.has(x) || !x.docOu || !Array.isArray(x.doc)) return;
      places.add(x); placeImage(x);
    });
    if (!P || !Object.keys(P).length) return;
    const faits = new WeakSet(); let n = 0;
    parcours(noms, (x, chemin, parent, ctx) => {
      const f = forme(x);
      if (chemin.length < 2 || faits.has(x) || (f !== 'objet' && f !== 'tuple')) return;
      const c = cleDe(x, ctx), ph = P[c];
      if (!ph || !ph.p || (modifs[c] && 'e' in modifs[c])) return;
      const ie = f === 'objet' ? 'e' : 3;   /* une question « tuple » : [énoncé, réponse, leurres, explication] */
      if (typeof x[ie] === 'string' && x[ie].includes('mnemo-phrase')) return;
      faits.add(x);
      /* v14 (22 déc. 2026, Stéphane : « chaque réponse doit comprendre au moins deux phrases rédigées ») : x, l'explication
         écrite pour la phrase-réponse, vient après elle (et après l'ancienne explication, quand elle est gardée) */
      /* 30 déc. 2026 (Stéphane : « quand l'élément de réponse et la première explication disent strictement la même chose,
         ne laisser que l'élément de réponse ») : les phrases de l'explication qui redisent la phrase-réponse (mêmes mots en
         jaune, à peu près autant de mots) sont retirées */
      if (typeof x[ie] === 'string' && x[ie]) x[ie] = sansRedite(ph.p, x[ie]);
      x[ie] = `<span class="mnemo-phrase">${ph.p}</span>${ph.e === '-' || !x[ie] ? '' : ` ${x[ie]}`}${ph.x ? ` ${ph.x}` : ''}`;
      n += 1;
    });
    if (n) console.info(`MNEMEDUCATION : ${n} phrase(s)-réponse(s).`);
  }

  /* --- Pour l'atelier : la liste de toutes les questions de l'application --- */
  /* v16 (23 déc. 2026, Stéphane : « les jeux sont devenus extrêmement lents ») : les programmes étaient retéléchargés en entier,
     sans cache, plusieurs fois à chaque ouverture de page (plus d'un méga-octet chaque fois). Les adresses portent déjà leur
     numéro de version (app.js?v=…) : le navigateur peut donc reprendre sa copie, et on ne les lit qu'une fois, toutes en même temps. */
  let SOURCES = null;
  function sourcesDuProgramme() {
    if (SOURCES) return SOURCES;
    const ici = location.origin;
    const srcs = [...document.scripts].map((s) => s.src).filter((s) => s && s.startsWith(ici) && !/corrections\.js/.test(s));
    SOURCES = Promise.all(srcs.map((s) => fetch(s).then((r) => r.text()).catch(() => ''))).then((L) => L.join('\n'));
    return SOURCES;
  }
  /* des noms lisibles pour les séries : « CE1 – CE2 · Solides et liquides » plutôt que « B_ETATS » */
  function nomsLisibles(src) {
    const parBanque = {}, gens = {};
    for (const m of src.matchAll(/GEN(?:\.([\w$]+)|\[\s*['"]([^'"]+)['"]\s*\])\s*=\s*gen(?:Banque|Mixte)\(\s*([A-Za-z_$][\w$]*)\s*,\s*(['"])((?:\\.|(?!\4).)*)\4/g)) {
      const gen = m[1] || m[2], banque = m[3], notion = m[5].replace(/\\(.)/g, '$1');
      gens[gen] = banque; if (!parBanque[banque]) parBanque[banque] = notion;
    }
    const P = ev('PARCOURS'), CL = ev('CLASSES') || [], nomClasse = (id) => (CL.find((c) => c.id === id) || {}).nom || id;
    const niveauBanque = {}, titreQuiz = {};
    if (P) Object.values(P).flat().forEach((e) => {
      if (!e || !e.classes) return;
      if (e.gen && gens[e.gen] && !niveauBanque[gens[e.gen]]) niveauBanque[gens[e.gen]] = nomClasse(e.classes[0]);
      if (e.quiz && !titreQuiz[e.quiz]) titreQuiz[e.quiz] = `${nomClasse(e.classes[0])} · ${e.titre}`;
    });
    return { parBanque, niveauBanque, titreQuiz };
  }
  async function inventaire() {
    const src = await sourcesDuProgramme();
    const noms = [...new Set([...src.matchAll(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm)].map((m) => m[1]))];
    const N = nomsLisibles(src);
    const series = typeof MNEMO_SERIES !== 'undefined' ? MNEMO_SERIES : (window.MNEMO_SERIES || null);
    const questions = [], conteneurs = {}, racinesUtiles = new Set();
    const nomConteneur = (arr, chemin) => {
      if (series && arr && series.get && series.get(arr)) return series.get(arr);
      const r = chemin[0];
      if (r === 'QUIZ' && chemin.length === 2) return N.titreQuiz[chemin[1]] || `Quiz de cours › ${chemin[1]}`;
      if (chemin.length === 1 && N.parBanque[r]) return `${N.niveauBanque[r] ? `${N.niveauBanque[r]} · ` : ''}${N.parBanque[r]}`;
      /* un texte, un savant… : on cherche un titre ou un nom le long du chemin */
      const etiquettes = [];
      let v = ev(r);
      for (const k of chemin.slice(1)) { if (v == null) break; v = v[k]; if (v && !Array.isArray(v) && typeof v === 'object') { const t = v.titre || v.nom || v.titreComplet; if (typeof t === 'string') etiquettes.push(net(t)); } }
      const base = chemin.map((k, i) => (i === 0 && k === 'QUIZ' ? 'Quiz de cours' : typeof k === 'number' ? `n° ${k + 1}` : k)).join(' › ');
      return etiquettes.length ? `${etiquettes.join(' › ')} (${base})` : base;
    };
    const dejaCle = new Set();
    parcours(noms, (x, chemin, parent, ctx) => {
      if (chemin.length < 2) return;   /* un objet isolé qui ressemble à une question, sans série : on l'ignore */
      const f = forme(x), cle = cleDe(x, ctx);
      racinesUtiles.add(chemin[0]);   /* toutes les racines où elle se trouve : la correction s'appliquera partout */
      if (dejaCle.has(cle)) return;   /* la même question, rangée deux fois : on ne la montre qu'une fois */
      dejaCle.add(cle);
      const cont = Array.isArray(parent) ? chemin.slice(0, -1) : chemin, idc = JSON.stringify(cont);
      if (!conteneurs[idc]) { let nom = nomConteneur(parent, cont); /* un nom encore brut (« NARRATEUR › chatbotte ») : on y ajoute le titre du texte, s'il n'y est pas */
        if (ctx && /^[A-Z_0-9]+(?: › |$)/.test(nom) && !nom.endsWith(net(ctx))) nom = `${nom} › ${net(ctx)}`; conteneurs[idc] = { conteneur: cont, nom, forme: f, n: 0 }; }
      conteneurs[idc].n += 1;
      questions.push({ cle, forme: f, conteneur: idc, orig: lire(x) });
    });
    return {
      app: location.pathname.split('/').filter(Boolean).slice(-2, -1)[0] || location.pathname.split('/').filter(Boolean)[0] || '',
      titre: document.title,
      racines: noms.filter((n) => racinesUtiles.has(n)),   /* dans l'ordre du programme : la clé d'une question se calcule toujours au même endroit */
      images: typeof depuisBanque === 'function' || typeof questionsQuiz === 'function' || typeof diapoQuizRepond === 'function',   /* 1er janv. 2027 : MNEMOGRAM aussi */
      conteneurs: Object.values(conteneurs).map((c) => ({ ...c, id: JSON.stringify(c.conteneur) })),
      questions,
    };
  }

  /* v25 (25 déc. 2026, Stéphane : « aller directement à une question, sans refaire tout le questionnaire, réservé à
     l'administrateur »). L'adresse ?voir=H913 (le lien « Voir dans l'application » de l'atelier) ouvre le quiz qui contient
     cette question et l'affiche tout de suite. Dans le navigateur où l'atelier a été ouvert (l'administrateur), un petit bouton
     🔢, en bas à gauche, demande le numéro. Les joueurs ne le voient pas. */
  /* 30 déc. 2026 (Stéphane, T1505) : les questions des films sont montrées dans les quiz par une « vue » (un Proxy) ;
     sa clé est celle de la question d'origine, que la vue donne par __cible */
  const origineDe = (y) => { let o = y, n = 0; try { while (o && o.__cible && o.__cible !== o && n < 5) { o = o.__cible; n += 1; } } catch (e) {} return o; };
  const cleDeVue = (y) => (y ? CLES.get(y) || CLES.get(origineDe(y)) : undefined);
  /* l'entrée du parcours qui joue ce quiz (le film d'un savant, avec sa partie) : la page de jeu l'ouvre comme depuis le parcours */
  const entreeDuQuiz = (k) => { try { const P = ev('PARCOURS') || {}; for (const p of Object.keys(P)) { const e = (P[p] || []).find((x) => x && x.quiz === k); if (e) return { ...e, partie: e.partie || p }; } } catch (e) {} return null; };
  /* une phrase de l'explication qui redit la phrase-réponse : même texte, ou mêmes mots en jaune et à peu près autant de mots */
  function sansRedite(p, e) {
    const motsP = plat(p).split(' ').filter(Boolean), jP = plat((String(p).match(/<strong>[\s\S]*?<\/strong>/g) || []).join(' '));
    const phrases = String(e).split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý«<])/);
    /* 31 déc. 2026 (Stéphane, M131 : « C'est l'architecte. C'est l'architecte : il imagine… ») : une explication qui recommence
       par la phrase-réponse suivie de deux-points ou d'une virgule ne garde que la suite (« Il imagine le bâtiment… ») */
    if (phrases.length) {
      const m = /^([^:;,]{3,120}?)\s*[:,]\s*([\s\S]+)$/.exec(phrases[0]);
      if (m && plat(m[1]) && plat(m[1]) === plat(p)) { const suite = m[2].replace(/^(\s*(?:<[^>]+>)*\s*)(\p{Ll})/u, (x, a, l) => a + l.toUpperCase()); phrases[0] = suite; }
    }
    while (phrases.length) {
      const s0 = phrases[0], ps = plat(s0); if (!ps) { phrases.shift(); continue; }
      const jS = plat((s0.match(/<strong>[\s\S]*?<\/strong>/g) || []).join(' '));
      const nS = ps.split(' ').length;
      const setP = new Set(motsP);
      const commun = ps.split(' ').filter((w) => setP.has(w)).length / Math.max(nS, motsP.length);
      if (ps.split(' ').some((w) => /\d/.test(w) && !setP.has(w))) break;   /* elle donne un exemple chiffré (7/4, 45 ÷ 10) : on la garde */
      const meme = ps === plat(p) || (commun >= 0.8 && (!jS || jS === jP)) || (!jS && jP && ps === jP)
        || (nS <= 3 && ps.split(' ').every((w) => setP.has(w)));   /* une phrase courte dont tous les mots sont déjà dans la phrase-réponse (« À Croisset. ») */
      if (!meme) break;
      phrases.shift();
    }
    const r = phrases.join(' ').trim();
    if (r !== String(e).trim()) (window.MNEMO_REDITES = window.MNEMO_REDITES || []).push([p, e]);   /* pour vérifier : la liste des redites retirées */
    return r;
  }
  window.MNEMO_SANS_REDITE = sansRedite;
  async function allerA(saisie, silencieux) {
    const alert = (m) => { if (!silencieux) window.alert(m); };
    const num = parseInt(String(saisie || '').replace(/\D+/g, ''), 10);
    if (!num) return false;
    let N = null;
    try { const r = await fetch('numeros.json', { cache: 'no-cache' }); if (r.ok) N = await r.json(); } catch (e) {}
    const cle = N && N.n && Object.keys(N.n).find((k) => N.n[k] === num);
    if (!cle || typeof QUIZ === 'undefined') { alert(`La question n° ${num} est introuvable.`); return false; }
    const cles = Object.keys(QUIZ).filter((k) => Array.isArray(QUIZ[k]) && !k.startsWith('__'));
    cles.sort((a, b) => (/^th[45]-/.test(a) ? 1 : 0) - (/^th[45]-/.test(b) ? 1 : 0));
    let quiz = null, x = null;
    cles.sort((a, b) => (/^sav-/.test(b) ? 1 : 0) - (/^sav-/.test(a) ? 1 : 0));   /* une question de film : d'abord le quiz de son film */
    for (const k of cles) { const t = QUIZ[k].find((y) => y && cleDeVue(y) === cle); if (t) { quiz = k; x = t; break; } }
    if (!x) {
      /* 30 déc. 2026 (Stéphane) : une question de film (ou d'une autre réserve) qu'aucun quiz ne contient : on la joue seule,
         fabriquée comme une question culturelle */
      const titre = `Question n° ${(N.lettre || '')}${num}`;
      let y = null, culture = false;
      const dans = (L) => (Array.isArray(L) ? L.find((z) => z && cleDeVue(z) === cle) : null);
      for (const sv of (ev('SAVANTS') || [])) { const t = dans(sv.questions); if (t) { y = t; culture = true; break; } }
      const cherche = (o, ch, prof) => { if (!o || prof > 4) return null; if (Array.isArray(o)) { const t = dans(o); return t ? [t, ch] : null; } if (typeof o === 'object') for (const k of Object.keys(o)) { const r = cherche(o[k], `${ch}/${k}`, prof + 1); if (r) return r; } return null; };
      if (!y) for (const nom of ['CULTURE_SUPER', 'QUIZ_THEMES_PLUS']) { const r = cherche(ev(nom), nom, 0); if (r) { y = r[0]; culture = nom === 'CULTURE_SUPER' || /culture/i.test(r[1]); break; } }
      if (y && typeof openGame === 'function' && typeof startGame === 'function') {
        QUIZ.__voir = [y]; openGame({ quiz: '__voir', n: 1, titre }); startGame();
        const g = ev('game');
        try { if (g && typeof window.MNEMO_FABRIQUE === 'function') { const L = window.MNEMO_FABRIQUE(y, culture); if (L && L.length) { g.questions = L; g.index = 0; showQuestion(); } } } catch (e) {}
        return true;
      }
    }
    if (!x) { if (typeof window.mnemoVoirHorsQuiz === 'function' && window.mnemoVoirHorsQuiz(cle, `Question n° ${(N.lettre || '')}${num}`)) return true; alert(`La question n° ${num} n'est dans aucun quiz ni aucun exercice : elle se trouve dans un film.`); return false; }
    const enonce = plat(estTuple(x) ? x[0] : x.q);
    if (typeof openGame !== 'function') return false;
    const ent = entreeDuQuiz(quiz);
    openGame({ ...(ent || {}), quiz, n: 999, titre: `Question n° ${(N.lettre || '')}${num}` });
    await new Promise((ok) => setTimeout(ok, 400));
    const dep = document.getElementById('nat-start-button'); if (dep && dep.offsetParent) dep.click(); else if (silencieux && typeof startGame === 'function') { try { startGame(); } catch (e) {} }
    await new Promise((ok) => setTimeout(ok, 400));
    if (typeof game === 'undefined' || !game.questions) return false;
    /* 1er janv. 2027 : à énoncé égal (« Quel est ce pays… ? »), la question qui a aussi la même réponse */
    const memeT = (q) => plat(q.court || q.voix || q.enonce) === enonce || plat(q.enonce || '').endsWith(enonce);
    const rX = (() => { try { return plat(String(estTuple(x) ? x[1] : (x.r ?? x.rep ?? ''))); } catch (e) { return ''; } })();
    let i = rX ? game.questions.findIndex((q) => memeT(q) && plat(String(q.bonne ?? q.rep ?? '')) === rX) : -1;
    if (i < 0) i = game.questions.findIndex(memeT);
    if (i >= 0) { game.index = i; showQuestion(); }
    return i >= 0;
  }
  (function boutonAdmin() {
    let admin = false; try { admin = localStorage.getItem('mnemo-admin') === '1'; } catch (e) {}
    const voir = new URLSearchParams(location.search).get('voir');
    const lance = () => { if (voir) setTimeout(() => allerA(voir), 1200); };
    if (document.readyState === 'complete') lance(); else window.addEventListener('load', lance);
    if (!admin) return;
    const pose = () => {
      if (document.getElementById('mnemo-aller')) return;
      document.body.insertAdjacentHTML('beforeend', '<button type="button" id="mnemo-aller" title="Administrateur : aller directement à une question" style="position:fixed;left:10px;bottom:10px;z-index:500;font:600 13px system-ui,sans-serif;background:#fffdf9;border:1px solid #b9a27a;border-radius:16px;padding:5px 12px;cursor:pointer;opacity:.8">🔢 Aller à la question…</button>');
      document.getElementById('mnemo-aller').addEventListener('click', () => { const v = prompt('Numéro de la question (par exemple 913 ou H913) :'); if (v) allerA(v); });
    };
    if (document.body) pose(); else document.addEventListener('DOMContentLoaded', pose);
  })();

  /* v16 (30 déc. 2026, demande de Stéphane : « pourquoi une page différente ? j'utiliserais exactement les mêmes ») :
     LE SUPER QUIZ JOUE DANS LA PAGE DE L'APPLI. La page du super quiz ouvre l'appli dans un cadre (?sq=1) et lui demande
     une question par sa clé d'atelier : l'appli la montre avec sa propre page de jeu (le tableau, l'étiquette, la voix,
     la correction qui se déplie, les cartes et les images). L'appli dit au super quiz si la réponse est juste, et le
     bouton « Suivant » passe la main au super quiz. Le haut de l'appli (bandeau, progression) est caché : le super quiz
     a le sien (la roue, le score, la matière, le numéro). */
  (function superquiz() {
    if (!/[?&]sq=1\b/.test(location.search)) return;
    let P = null; try { P = window.parent !== window ? window.parent : null; } catch (e) { P = null; }
    const H = () => { try { return P && P.MNEMO_SQ_HOTE; } catch (e) { return null; } };
    /* la voix passe par la page du super quiz : elle a déjà le droit de parler (le clic sur « Jouer ») */
    try { if (P && P.speechSynthesis) { Object.defineProperty(window, 'speechSynthesis', { value: P.speechSynthesis, configurable: true }); window.SpeechSynthesisUtterance = P.SpeechSynthesisUtterance; } } catch (e) {}
    document.documentElement.classList.add('mnemo-sq');
    const st = document.createElement('style');
    st.textContent = `html.mnemo-sq #global-topbar, html.mnemo-sq #natures-panel .progress-row, html.mnemo-sq #natures-panel .progress-track, html.mnemo-sq #nat-ready-screen,
      html.mnemo-sq #welcome-panel, html.mnemo-sq #results-panel, html.mnemo-sq #bg-mosaic, html.mnemo-sq #mnemo-aller { display:none !important; }
      html.mnemo-sq .mm-cours, html.mnemo-sq .dq-cult, html.mnemo-sq .mc-etiq-ex { display:none !important; }   /* 30 déc. 2026 (Stéphane) : pas d'étiquette rose dans le super quiz */
      html.mnemo-sq #natures-panel, html.mnemo-sq #nat-quiz-grid, html.mnemo-sq .quiz-grid { margin-top:0 !important; padding-top:0 !important; }
      html.mnemo-sq body { padding-top:0 !important; margin-top:0 !important; min-height:0 !important; }
      html.mnemo-sq .main-content { padding-top:4px !important; margin-top:0 !important; min-height:0 !important; max-width:none !important; }
      html.mnemo-sq .app-shell { padding:0 6px 4px !important; max-width:none !important; }   /* 31 déc. 2026 (Stéphane : « remonter tout pour faire un tableau plus grand ») */
      html.mnemo-sq #nat-quiz-grid, html.mnemo-sq #natures-panel { max-width:none !important; }
      html.mnemo-sq .sentence-card { min-height:calc(100vh - 10px) !important; box-sizing:border-box; }
      .nat-sentence-card { padding-bottom:58px !important; }   /* le texte ne passe plus sous « Réécouter la question-réponse » */`;
    (document.head || document.documentElement).appendChild(st);
    let pret = null;
    const prepare = () => pret || (pret = inventaire().then(() => true).catch(() => true));
    function accroche() {
      if (typeof repondu === 'function' && !repondu.__sq) {
        const avant = repondu;
        const apres = function (juste) {
          const r = avant.apply(this, arguments);
          try { const g = ev('game'); H().rep(!!juste && !(g && g.essais > 0)); } catch (e) {}
          try { const nb = document.getElementById('nat-next-button'); if (nb) nb.textContent = 'Question suivante →'; } catch (e) {}
          return r;
        };
        apres.__sq = true; apres.__mnemoCorr = avant.__mnemoCorr; repondu = apres; window.repondu = apres;
      }
    }
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('#nat-next-button');
      const g = ev('game');
      if (b && g && g.repondu) { e.stopImmediatePropagation(); e.preventDefault(); try { H().suivant(); } catch (er) {} }
    }, true);
    const attend = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const enonceDe = (x) => plat(estTuple(x) ? x[0] : x.q);
    async function montre(cle, titre) {
      await prepare(); accroche();
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      const Q = ev('QUIZ'), g = ev('game');
      if (!Q || !g || typeof openGame !== 'function' || typeof startGame !== 'function') return false;
      const trouveDans = (L) => (Array.isArray(L) ? L.find((y) => y && cleDeVue(y) === cle) : null);
      let quiz = null, x = null;
      const cles = Object.keys(Q).filter((k) => Array.isArray(Q[k]) && !k.startsWith('__'));
      cles.sort((a, b) => (/^(th[45]-|t[12]-|cult-t2-)/.test(a) ? 1 : 0) - (/^(th[45]-|t[12]-|cult-t2-)/.test(b) ? 1 : 0));
      cles.sort((a, b) => (/^sav-/.test(b) ? 1 : 0) - (/^sav-/.test(a) ? 1 : 0));
      for (const k of cles) { const t = trouveDans(Q[k]); if (t) { quiz = k; x = t; break; } }
      /* 30 déc. 2026 (Stéphane, S220) : la partie de l'appli (le vivant, la matière…) décide de certaines images de la correction */
      const partieDe = (k) => { try { const P = ev('PARCOURS') || {}; for (const p of Object.keys(P)) if ((P[p] || []).some((e) => e && (e.quiz === k || e.quizCulture === k || e.jeu === k))) return p; const m = String(k).match(/^(?:ce|cm|65|43)-([a-z]+)/); return m ? m[1] : undefined; } catch (e) { return undefined; } };
      const posePartie = (k) => { try { const cg = ev('currentGame'); if (cg && !cg.partie) { const p = partieDe(k); if (p) cg.partie = p; } } catch (e) {} };
      const seule = (i) => { g.questions = [g.questions[i]]; g.index = 0; showQuestion(); return true; };
      if (x) {
        const ent = entreeDuQuiz(quiz);
        openGame({ ...(ent || {}), quiz, n: 999, titre }); posePartie(quiz); startGame();
        const e0 = enonceDe(x);
        /* 1er janv. 2027 (Stéphane, H328 : « l'explication mélange Pologne et Espagne ») : plusieurs questions ont le même
           énoncé (« Quel est ce pays de l'Union européenne ? ») ; on prend celle qui a aussi la même réponse et la même carte */
        const memeTexte = (q) => plat(q.court || q.voix || q.enonce) === e0 || plat(q.enonce || '').endsWith(e0);
        const rx = plat(String(estTuple(x) ? x[1] : (x.r ?? x.rep ?? ''))), cx = estTuple(x) ? '' : String(x.carte || '');
        const L0 = g.questions || [];
        let i = L0.findIndex((q) => memeTexte(q) && plat(String(q.bonne ?? q.rep ?? '')) === rx && (!cx || String(q.carte || '') === cx));
        if (i < 0) i = L0.findIndex((q) => memeTexte(q) && plat(String(q.bonne ?? q.rep ?? '')) === rx);
        if (i < 0) i = L0.findIndex(memeTexte);
        if (i >= 0) return seule(i);
      }
      if (!x) { for (const s of (ev('SAVANTS') || [])) { const t = trouveDans(s.questions); if (t) { x = t; break; } } }
      let culture = !!x;   /* une question de diaporama est une question culturelle */
      /* les autres réserves de questions (la batterie du super quiz, les quiz en plus des thèmes) : on y cherche partout */
      const cherche = (o, chemin, prof) => {
        if (!o || prof > 4) return null;
        if (Array.isArray(o)) { const t = trouveDans(o); return t ? [t, chemin] : null; }
        if (typeof o === 'object') for (const k of Object.keys(o)) { const r = cherche(o[k], `${chemin}/${k}`, prof + 1); if (r) return r; }
        return null;
      };
      if (!x) for (const nom of ['CULTURE_SUPER', 'QUIZ_THEMES_PLUS']) { const r = cherche(ev(nom), nom, 0); if (r) { x = r[0]; culture = nom === 'CULTURE_SUPER' || /culture/i.test(r[1]); break; } }
      if (x) {
        Q.__sq = [x]; openGame({ quiz: '__sq', n: 1, titre }); startGame();
        if (typeof window.MNEMO_FABRIQUE === 'function') { try { const L = window.MNEMO_FABRIQUE(x, culture); if (L && L.length) { g.questions = L; g.index = 0; showQuestion(); return true; } } catch (e) {} }
        if (g.questions && g.questions.length) return seule(0);
      }
      if (typeof window.mnemoVoirHorsQuiz === 'function' && window.mnemoVoirHorsQuiz(cle, titre)) {
        await attend(450); if (typeof startGame === 'function' && !(g.questions && g.questions.length && g.index === 0 && document.querySelector('#nat-quiz-grid:not(.hidden)'))) startGame();
        return !!(g.questions && g.questions.length);
      }
      return false;
    }
    /* la hauteur de la page de jeu, pour que le cadre du super quiz s'ajuste */
    const zone = () => document.getElementById('natures-panel') || document.body;
    try { new ResizeObserver(() => { try { H().hauteur(location.pathname, Math.ceil(zone().getBoundingClientRect().bottom + window.scrollY + 16)); } catch (e) {} }).observe(document.body); } catch (e) {}
    /* 1er janv. 2027 (Stéphane : « ces pages-là ne se présentent pas comme les autres ») : une question d'une appli qui n'a pas
       de page de quiz (la grammaire) est montrée telle quelle dans la page d'une autre appli, avec la même présentation. */
    async function montreQuestion(o, titre) {
      await prepare(); accroche();
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      const Q = ev('QUIZ'), g = ev('game');
      if (!Q || !g || !o || typeof openGame !== 'function' || typeof startGame !== 'function') return false;
      try { placeImage(o); } catch (e) {}   /* ses images vont avec la correction, comme dans l'appli */
      Q.__sq = [o]; openGame({ quiz: '__sq', n: 1, titre }); startGame();
      if (typeof window.MNEMO_FABRIQUE === 'function') { try { const L = window.MNEMO_FABRIQUE(o, false); if (L && L.length) { g.questions = L; g.index = 0; showQuestion(); return true; } } catch (e) {} }
      return !!(g.questions && g.questions.length);
    }
    /* 1er janv. 2027 : une série de questions (le questionnaire d'un diaporama de MNEMOGRAM), posée dans cette page comme
       les questions de l'appli : tableau, boutons verts, correction, et l'écran des résultats ; fin(score, total) à la fin */
    async function montreSerie(L, titre, fin) {
      await prepare(); accroche();
      if ('speechSynthesis' in window) speechSynthesis.cancel();
      const Q = ev('QUIZ'), g = ev('game');
      if (!Q || !g || !L || !L.length || typeof openGame !== 'function' || typeof startGame !== 'function') return false;
      L.forEach((o) => { try { placeImage(o); } catch (e) {} });
      Q.__sq = L.slice(); openGame({ quiz: '__sq', n: L.length, titre }); startGame();
      if (typeof window.MNEMO_FABRIQUE === 'function') {
        try { const Z = []; L.forEach((o) => { const x = window.MNEMO_FABRIQUE(o, false); if (x && x.length) Z.push(...x); }); if (Z.length) { g.questions = Z; g.index = 0; showQuestion(); } } catch (e) {}
      }
      const sr = ev('showResults');
      if (typeof sr === 'function' && !sr.__serie) {
        const sr2 = function () { const r = sr.apply(this, arguments); try { const g2 = ev('game'); if (window.__mnemoFinSerie) { const f = window.__mnemoFinSerie; window.__mnemoFinSerie = null; f(g2.score, g2.questions.length); } } catch (e) {} return r; };
        sr2.__serie = true; try { window.__f = sr2; (0, eval)('showResults = window.__f'); delete window.__f; } catch (e) {}
      }
      window.__mnemoFinSerie = fin || null;
      return !!(g.questions && g.questions.length);
    }
    window.MNEMO_SQ = { montre, montreQuestion, montreSerie, prepare, pret: false };
    const go = () => setTimeout(() => prepare().then(() => { window.MNEMO_SQ.pret = true; }), 600);
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
  })();
  /* 1er janv. 2027 (Stéphane, H1121 : « une image que je n'ai pas dans l'atelier ; il faut une correspondance exacte entre
     l'atelier et ce qu'on voit dans les applis ») : L'ATELIER LIT EN DIRECT CE QUE L'APPLI MONTRE. Il ouvre la question par
     son numéro, note les images de la question, donne la bonne réponse et note les images de la correction, exactement
     comme l'élève les voit (images du programme, images des exercices et des diaporamas, cartes, frises, et les tiennes). */
  async function vueVivante(num) {
    const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));
    window.__mnemoSansEnlever = true;
    try {
      { const g0 = ev('game'); if (g0) { g0.questions = []; g0.index = 0; g0.repondu = false; } }
      if (!(await allerA(num, true))) return null;
      await attendre(600);
      let g = ev('game');
      /* une question hors des quiz (banque d'exercices) s'ouvre en deux temps, comme dans le super quiz */
      if (g && !(g.questions && g.questions.length) && typeof startGame === 'function') { await attendre(450); if (!(g.questions && g.questions.length)) { try { startGame(); } catch (e) {} await attendre(500); } }
      g = ev('game');
      const q = g && g.questions && g.questions[g.index]; if (!q) return null;
      const zone = document.getElementById('nat-sentence'); if (!zone) return null;
      if (!g.repondu && typeof repondu === 'function') { try { repondu(true); } catch (e) {} }
      await attendre(1200);
      const conv = ({ id, el, z }) => {
        const fig = el.closest ? (el.closest('figure') || el) : el;
        const leg = net((fig.querySelector && fig.querySelector('figcaption') ? fig.querySelector('figcaption').innerHTML : '') || '').replace(/\s*Wikimedia Commons\s*$/, '');
        const im = el.tagName === 'IMG' ? el : (el.querySelector ? el.querySelector('img') : null);
        const sv = el.tagName && el.tagName.toLowerCase() === 'svg' ? el : (el.querySelector ? el.querySelector('svg') : null);
        return { id, z, leg, src: im ? im.getAttribute('src') : '', svg: !im && sv ? sv.outerHTML : '' };
      };
      const L = imagesDeZone(zone).map(conv);
      return { q: net(q.enonce || q.q || ''), r: net(String(q.bonne ?? q.rep ?? '')), iq: L.filter((x) => x.z === 'q'), ic: L.filter((x) => x.z === 'c') };
    } catch (e) { return null; } finally { window.__mnemoSansEnlever = false; }
  }
  /* 1er janv. 2027 (Stéphane : « les questionnaires qui suivent les diaporamas doivent se présenter exactement comme le super
     quiz ») : les images de la correction d'une question de diaporama de MNEMOGRAM (images vues et images de l'atelier),
     pour les passer à la page qui pose les questions */
  const imagesCorrection = (q, r) => {
    const L = [], vus = new Set(), pose = (d) => { if (!d || !d[0]) return; const k = String(nomImage(d[0])).replace(/_/g, ' '); if (vus.has(k)) return; vus.add(k); L.push([d[0], d[1] || '']); };
    try { const x = imageAtelierDe(q || ''); if (x && x.docs) x.docs.forEach(pose); } catch (e) {}
    try { const v = imageVueDe(q, r); if (v && v.d) v.d.forEach(pose); } catch (e) {}
    return L;
  };
  window.MNEMO_CORRECTIONS = { imagesCorrection, vueVivante, allerA, inventaire, applique, figureDoc, urlImage, cle: (x) => CLES.get(x), version: 'v16' };
  surveilleImagesLocales();
  if (ATELIER) return;
  brancheImages();
  brancheCorrection();   /* v4 : toujours, pour montrer les liens Commons avec la correction (les images ajoutées se lisent au moment de la réponse) */
  brancheDiapoQuiz();
  fetch('images-quiz.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).then((L) => { if (Array.isArray(L)) IMAGES_VUES = L; }).catch(() => {});
  /* v20 (23 déc. 2026) : LES ANCIENNES CLÉS. Quand le texte d'une question change (« … c'est… » devenu « Comment nommer… ? »),
     sa clé change aussi. anciennes-cles.json, à côté de l'application, dit vers quelle question chaque ancienne clé mène :
     un changement fait dans l'atelier sur l'ancienne version de la question reste donc appliqué à la nouvelle. */
  const versNouvelles = (C) => fetch('anciennes-cles.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((A) => {
    if (!C || !C.modifs || !A || !Object.keys(A).length) return C;
    const fin = (k) => { let n = 0; while (A[k] && n < 20) { k = A[k]; n += 1; } return k; };
    const M = {};
    Object.keys(C.modifs).forEach((k) => { const k2 = fin(k); M[k2] = k2 === k ? { ...(M[k2] || {}), ...C.modifs[k] } : { ...C.modifs[k], ...(M[k2] || {}) }; });
    C.modifs = M; return C;
  });
  window.MNEMO_ANCIENNES_CLES = versNouvelles;
  fetch('corrections.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((C) => versNouvelles(C))
    .then((C) => { if (C) { const n = applique(C); if (n) console.info(`MNEMEDUCATION : ${n} correction(s) de l'atelier appliquée(s).`); } return C; })
    .catch(() => null)
    .then((C) => appliquePhrases(C));
  /* v8 (21 déc. 2026) : L'ATELIER DES DIAPORAMAS (atelier/diaporamas.html). Ses changements (titre, « à retenir », portrait,
     texte et images du film) sont dans diaporamas.json, à côté de l'application ; on les pose sur les diaporamas au
     démarrage. « Voir le film », dans l'atelier, ouvre l'application avec ?essai-diapo=<clé> : on y joue alors le
     diaporama tel qu'il est dans l'atelier, même pas encore enregistré. */
  const cibleDiapo = (cle) => {
    const S = ev('SAVANTS'); if (!Array.isArray(S)) return null;
    const [id, rj] = String(cle).split('#r'); const s = S.find((x) => x && x.id === id); if (!s) return null;
    return rj !== undefined ? ((s.realisations || [])[Number(rj)] || null) : s;
  };
  const poseDiapo = (x, m) => {
    if (!x || !m) return;
    ['titre', 'retenir', 'texte'].forEach((k) => { if (typeof m[k] === 'string') x[k] = m[k]; });
    if (m.portrait && typeof m.portrait === 'object') x.portrait = { ...(x.portrait || {}), ...m.portrait };
  };
  fetch('diaporamas.json', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((D) => { if (D && D.modifs) Object.entries(D.modifs).forEach(([cle, m]) => poseDiapo(cibleDiapo(cle), m)); })
    .catch(() => {})
    .then(() => {
      const essai = (/[?&]essai-diapo=([^&]+)/.exec(location.search) || [])[1];
      if (!essai) return;
      let E = null; try { E = JSON.parse(localStorage.getItem('mnemo-diapo-essai') || 'null'); } catch (e) {}
      const cle = decodeURIComponent(essai);
      if (E && E.cle === cle && E.entree) poseDiapo(cibleDiapo(cle), E.entree);
      setTimeout(() => {
        try {
          const lance = ev('diapoLance'); if (typeof lance !== 'function') return;
          const [id, rj] = cle.split('#r');
          if (rj !== undefined) { const dr = ev('diapoReal'), s = (ev('SAVANTS') || []).find((x) => x.id === id); if (typeof dr === 'function' && s) lance(dr(s, Number(rj))); }
          else { const x = cibleDiapo(cle); if (x) lance(x); }
        } catch (e) { console.warn(e); }
      }, 900);
    });
})();
