/* ======================================================================================
   MNEMEDUCATION — loupe.js (v1, 28 déc. 2026)
   Demande de Stéphane : « donner la possibilité, avec un système de loupes assez semblable à celui de Mnemart,
   d'agrandir les images et les cartes dans chaque appli : il y a trois loupes pour avancer en zoom dans l'image.
   En particulier pour les tableaux : on ne voit pas grand-chose si on laisse la page normale. »

   Le principe, repris de Mnemart (attachProgressiveLoupe) :
   - au départ, une seule petite loupe allumée, dans le coin de l'image ;
   - un clic sur la loupe allumée agrandit l'image et fait apparaître, à côté, une loupe plus grosse, allumée à son tour ;
     celle qu'on vient d'utiliser devient grise (on peut recliquer dessus pour revenir à ce palier) ;
   - trois loupes en tout : 1. l'image en grand, sur tout l'écran ; 2. zoom ×2 ; 3. zoom ×3,5.
     Aux paliers 2 et 3, on déplace l'image à la souris ou au doigt.
   - la croix, la touche Échap ou un clic à côté de l'image referment.
   L'image agrandie est lue au moment du clic : dans un diaporama, c'est toujours l'image affichée à ce moment-là.
   ====================================================================================== */
(function () {
  if (/[?&]atelier=1/.test(location.search)) return;   /* pas dans l'atelier des questions */
  const CADRES = '.mnemo-images figure, figure.hg-doc, .bt-fig, .mm-figure, .diapo-images, .hg-lieu-correction, .sq-img';
  const ZOOM = [1, 1, 2, 3.5];   /* palier 0 = l'image dans la page ; 1 = en grand ; 2 et 3 = zoom */

  const css = document.createElement('style');
  css.textContent = `
  .mnemo-loupe-cadre { position:relative; }
  .mnemo-loupe-btn { position:absolute; top:6px; left:6px; z-index:5; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center;
    font-size:16px; line-height:1; cursor:pointer; background:rgba(0,0,0,.72); color:#fff; border:1px solid rgba(255,255,255,.7); box-shadow:0 1px 4px rgba(0,0,0,.35); padding:0; }
  @media (hover:hover) { .mnemo-loupe-btn:hover { transform:scale(1.1); } }
  /* 31 déc. 2026 (Stéphane, M511 : « la loupe passe sur le camion, elle devrait être au-dessus ; descends ton camion ») */
  .mnemo-loupe-haut { padding-top:36px !important; }
  .mnemo-loupe-haut > .mnemo-loupe-btn { top:2px; }
  #mnemo-loupe { position:fixed; inset:0; z-index:100000; background:rgba(15,14,12,.92); display:none; align-items:center; justify-content:center; overflow:hidden; touch-action:none; }
  #mnemo-loupe.ouverte { display:flex; }
  #mnemo-loupe .ml-scene { max-width:96vw; max-height:90vh; display:flex; align-items:center; justify-content:center; transition:transform .18s ease-out; transform-origin:center center; }
  #mnemo-loupe .ml-scene img { width:96vw; height:88vh; object-fit:contain; display:block; user-select:none; -webkit-user-drag:none; }
  #mnemo-loupe .ml-scene svg { width:min(96vw, 160vh); height:auto; max-height:90vh; display:block; }
  #mnemo-loupe .ml-scene.svg-fond { background:#22322b; border-radius:8px; padding:8px; }
  #mnemo-loupe .ml-icones { position:absolute; top:12px; left:12px; display:flex; gap:6px; align-items:center; z-index:2; }
  #mnemo-loupe .ml-ic { border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; line-height:1; border:1px solid rgba(255,255,255,.7); padding:0; }
  #mnemo-loupe .ml-ic.lit { background:rgba(0,0,0,.75); color:#fff; }
  #mnemo-loupe .ml-ic.gris { background:rgba(90,90,90,.6); color:#ccc; filter:grayscale(1); opacity:.75; }
  #mnemo-loupe .ml-fleche { color:rgba(255,255,255,.75); font-size:.8rem; margin-left:2px; }
  #mnemo-loupe .ml-x { position:absolute; top:10px; right:14px; z-index:2; font:600 26px/1 system-ui,sans-serif; color:#fff; background:transparent; border:0; cursor:pointer; padding:6px 10px; }
  #mnemo-loupe .ml-leg { position:absolute; bottom:10px; left:50%; transform:translateX(-50%); max-width:90vw; color:#eee; font:italic 14px/1.35 Georgia,serif; text-align:center; text-shadow:0 1px 3px #000; z-index:2; }
  #mnemo-loupe .ml-aide { position:absolute; top:16px; left:50%; transform:translateX(-50%); color:rgba(255,255,255,.7); font:13px system-ui,sans-serif; z-index:2; white-space:nowrap; }`;
  document.head.appendChild(css);

  let fond = null, scene = null, icones = null, leg = null, aide = null;
  let niveau = 0, tx = 0, ty = 0, glisse = false, x0 = 0, y0 = 0, tx0 = 0, ty0 = 0;
  const fabrique = () => {
    if (fond) return;
    fond = document.createElement('div'); fond.id = 'mnemo-loupe';
    fond.innerHTML = '<div class="ml-icones"></div><div class="ml-aide"></div><button type="button" class="ml-x" title="Fermer (Échap)" aria-label="Fermer">✕</button><div class="ml-scene"></div><div class="ml-leg"></div>';
    document.body.appendChild(fond);
    scene = fond.querySelector('.ml-scene'); icones = fond.querySelector('.ml-icones'); leg = fond.querySelector('.ml-leg'); aide = fond.querySelector('.ml-aide');
    fond.querySelector('.ml-x').addEventListener('click', ferme);
    fond.addEventListener('click', (e) => { if (e.target === fond && !glisse) ferme(); });
    scene.addEventListener('pointerdown', (e) => { if (niveau < 2) return; e.preventDefault(); glisse = true; x0 = e.clientX; y0 = e.clientY; tx0 = tx; ty0 = ty; scene.style.transition = 'none'; });
    document.addEventListener('pointermove', (e) => { if (!glisse) return; tx = tx0 + (e.clientX - x0); ty = ty0 + (e.clientY - y0); borne(); pose(); });
    const stop = () => { if (!glisse) return; setTimeout(() => { glisse = false; }, 0); scene.style.transition = ''; };
    document.addEventListener('pointerup', stop); document.addEventListener('pointercancel', stop);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && fond.classList.contains('ouverte')) ferme(); });
  };
  const borne = () => {
    const z = ZOOM[niveau], w = scene.offsetWidth, h = scene.offsetHeight;
    const mx = Math.max(0, (w * z - innerWidth) / 2 + 40), my = Math.max(0, (h * z - innerHeight) / 2 + 40);
    tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty));
  };
  const pose = () => {
    const z = ZOOM[niveau];
    scene.style.transform = niveau >= 2 ? `translate(${tx}px, ${ty}px) scale(${z})` : '';
    scene.style.cursor = niveau >= 2 ? 'grab' : '';
  };
  const dessineIcones = () => {
    icones.innerHTML = '';
    for (let i = 0; i <= niveau; i += 1) {
      const b = document.createElement('button'); b.type = 'button';
      const t = 26 + i * 8; b.style.width = `${t}px`; b.style.height = `${t}px`; b.style.fontSize = `${Math.round(t * 0.55)}px`;
      b.className = `ml-ic ${i === niveau ? 'lit' : 'gris'}`; b.textContent = '🔍';
      b.title = i === niveau ? (niveau < 3 ? 'Agrandir encore' : 'Agrandissement maximal') : (i === 0 ? 'Revenir à la page' : 'Revenir à ce palier');
      b.addEventListener('click', (e) => { e.stopPropagation(); if (i === niveau) { if (niveau < 3) change(niveau + 1); } else change(i); });
      icones.appendChild(b);
    }
    const f = document.createElement('span'); f.className = 'ml-fleche'; f.textContent = niveau < 3 ? '↳ clique sur la loupe allumée' : '';
    icones.appendChild(f);
    aide.textContent = niveau >= 2 ? 'Fais glisser l\'image pour la déplacer' : '';
  };
  const change = (n) => {
    if (n <= 0) { ferme(); return; }
    niveau = Math.min(3, n); if (niveau < 2) { tx = 0; ty = 0; }
    borne(); pose(); dessineIcones();
  };
  /* l'image à montrer : la plus grande image (ou carte) visible du cadre, lue au moment du clic */
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 20 && r.height > 20 && s.visibility !== 'hidden' && +s.opacity !== 0; };
  const cible = (cadre) => {
    const L = [...cadre.querySelectorAll('img, svg')].filter((el) => !el.closest('.mnemo-loupe-btn') && !(el.tagName.toLowerCase() === 'svg' && el.parentElement.closest('svg')) && visible(el));
    L.sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return rb.width * rb.height - ra.width * ra.height; });
    return L[0] || null;
  };
  const grandeSource = (src) => String(src).replace(/([?&]width=)\d+/, '$12000').replace(/\/(\d{2,4})px-([^/]+)$/, (m, w, n) => `/${Math.max(+w, 2000)}px-${n}`);
  function ouvre(cadre) {
    const el = cible(cadre); if (!el) return;
    fabrique();
    scene.innerHTML = ''; scene.classList.remove('svg-fond');
    if (el.tagName.toLowerCase() === 'img') {
      const im = document.createElement('img'); im.alt = el.alt || ''; im.draggable = false;
      const g = grandeSource(el.currentSrc || el.src);
      im.src = g; if (g !== (el.currentSrc || el.src)) im.onerror = () => { im.onerror = null; im.src = el.currentSrc || el.src; };
      scene.appendChild(im);
    } else {
      const c = el.cloneNode(true); c.removeAttribute('width'); c.removeAttribute('height'); c.style.cssText = '';
      if (!c.getAttribute('viewBox')) { const r = el.getBoundingClientRect(); c.setAttribute('viewBox', `0 0 ${Math.round(r.width)} ${Math.round(r.height)}`); }
      scene.appendChild(c); scene.classList.add('svg-fond');
    }
    const fc = cadre.querySelector('figcaption, .diapo-legende, .leg');
    leg.textContent = fc ? fc.textContent.replace(/Wikimedia Commons\s*$/, '').trim() : (el.getAttribute('alt') || '');
    fond.classList.add('ouverte'); document.documentElement.style.overflow = 'hidden';
    niveau = 1; tx = 0; ty = 0; pose(); dessineIcones();
  }
  function ferme() { if (!fond) return; fond.classList.remove('ouverte'); scene.innerHTML = ''; niveau = 0; document.documentElement.style.overflow = ''; }

  /* poser la petite loupe sur chaque image ou carte assez grande */
  const equipe = (cadre) => {
    if (cadre.dataset.loupe || cadre.closest('#mnemo-loupe')) return;
    if (cadre.parentElement && cadre.parentElement.closest('[data-loupe]')) return;   /* un cadre dans un cadre déjà équipé */
    const el = cible(cadre); if (!el) return;
    const r = el.getBoundingClientRect(); if (r.width < 90 || r.height < 60) return;
    cadre.dataset.loupe = '1';
    if (getComputedStyle(cadre).position === 'static') cadre.classList.add('mnemo-loupe-cadre');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mnemo-loupe-btn'; b.textContent = '🔍';
    b.title = 'Agrandir l\'image'; b.setAttribute('aria-label', 'Agrandir l\'image');
    ['pointerdown', 'pointerup', 'mousedown'].forEach((t) => b.addEventListener(t, (e) => e.stopPropagation()));
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); ouvre(cadre); });
    cadre.appendChild(b);
    cadre.classList.add('mnemo-loupe-haut'); aligne(cadre);
  };
  /* la loupe, au-dessus de l'image, alignée sur son bord gauche */
  const aligne = (cadre) => { try { const b = cadre.querySelector(':scope > .mnemo-loupe-btn'); const el = cible(cadre); if (!b || !el) return; const x = el.getBoundingClientRect().left - cadre.getBoundingClientRect().left; b.style.left = `${Math.max(0, Math.round(x))}px`; } catch (e) {} };
  setInterval(() => document.querySelectorAll('.mnemo-loupe-haut').forEach(aligne), 700);
  let attente = null;
  const balaye = () => { attente = null; document.querySelectorAll(CADRES).forEach(equipe); };
  const plusTard = () => { if (!attente) attente = setTimeout(balaye, 350); };
  const go = () => {
    new MutationObserver(plusTard).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') plusTard(); }, true);   /* une image qui finit de se charger */
    balaye();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.MNEMO_LOUPE = { ouvre, ferme, version: 'v1' };
})();
