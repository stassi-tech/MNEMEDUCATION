/* ======================================================================================
   MNEMEDUCATION — themes.js (v1, 28 déc. 2026) : LA PRÉSENTATION PAR THÈMES, ET LE SUPER QUIZ
   Pour MNEMOSCIENCES et MNEMOHISTOGEO (chargé après app.js).

   Demandes de Stéphane :
   - 26 déc. 2026 : « réorganiser par thèmes » : chaque thème est un pavé qu'on ouvre, avec son exercice, ses diaporamas,
     son bilan, et trois quiz de plus en plus longs (10, 20, 30 questions), cours et culture mélangés.
   - 28 déc. 2026 : « en dessous des blocs thématiques, on va simplement mettre un super quiz ; on ne remet pas les bilans.
     Le contenu du super quiz dépend de ce qui a été coché plus haut par le joueur. S'il n'y a rien de culturel, il n'y a
     que des questions de cours. Si un ou deux boutons culturels ont été cochés, les questions dépendent de ces boutons.
     Dans le bouton de chaque thème, une petite image, pour que ce soit plus vivant. Les thèmes, un super quiz. »

   Un thème = un exercice du parcours (l'ordre est celui de THEMES_MOTS quand il existe, sinon celui des exercices),
   avec les diaporamas qui le suivent dans le parcours.
   Les six « boutons culturels » sont ceux de « Ton parcours » (affichage.js) : personnages, œuvres d'art, métiers,
   technologie, loisirs, lire et voir. Ce qui est décoché est rangé dans localStorage, clé mnemo-affichage-prolongements-<appli> (un choix par appli depuis le 30 déc. 2026).
   ====================================================================================== */
(function presentationParTheme() {
  if (/[?&]atelier=1/.test(location.search)) return;
  const APP = (location.pathname.match(/\/(histogeo|sciences|ortho|maths|textes|gram)\//) || [])[1] || 'sciences';
  /* 29 déc. 2026 : « la même présentation pour toutes les applications ». Histoire-géo et sciences ont des thèmes riches
     (bilan du thème, trois quiz de niveau) ; dans les autres applis, un thème = un exercice et ses diaporamas. */
  const RICHE = typeof THEMES_MOTS !== 'undefined' || typeof QUIZ_THEMES_PLUS !== 'undefined';
  const CLE_VUE = `mnemo${APP}-vue`;
  const vue = () => 'theme';   /* 29 déc. 2026 (Stéphane) : une seule présentation, par thèmes ; plus de « par étapes » */
  const SORTES = { personnage: 'personnages', oeuvre: 'œuvres d\'art', metier: 'métiers', technologie: 'technologie', loisir: 'loisirs', lecture: 'lire et voir' };
  const NB_SUPER = 20;
  const st = document.createElement('style');
  st.textContent = `.th-rappel-et{display:inline-block;align-self:flex-start;font:700 .72rem system-ui,sans-serif;color:#fff;background:#7a5c35;border-radius:9px;padding:1px 8px;margin-bottom:3px}
  .mm-ctx{text-transform:none;letter-spacing:.02em;color:#ffd27a;font-weight:600}
  .th-bascule{grid-column:1/-1;display:flex;gap:6px;justify-content:center;align-items:center;font:600 .78rem system-ui,sans-serif;color:#6b5a3e;margin:-4px 0 2px}
  .th-bascule button{font:inherit;border:1px solid #b9a27a;background:#fffdf9;color:#6b5a3e;border-radius:14px;padding:3px 12px;cursor:pointer}
  .th-bascule button.on{background:#6b4a2b;color:#fff;border-color:#6b4a2b}
  .th-pave{grid-column:1/-1;border:2px solid var(--cta-dark,#4a3220);border-radius:6px;background:#fffdf9;overflow:hidden}
  .th-pave>summary{list-style:none;cursor:pointer;background:var(--cta,#6b4a2b);color:#fff;padding:10px 16px 10px 10px;display:flex;align-items:center;gap:14px;min-height:64px}
  .th-pave>summary::-webkit-details-marker{display:none}
  .th-pave>summary .th-img{width:56px;height:56px;flex:0 0 56px;border-radius:6px;object-fit:cover;background:#f3e7cf;border:2px solid rgba(255,255,255,.55)}
  .th-pave>summary .th-img-vide{display:flex;align-items:center;justify-content:center;font-size:26px}
  .th-pave>summary .th-num{font:700 .8rem system-ui,sans-serif;opacity:.85;white-space:nowrap}
  .th-pave>summary .th-titre{font:700 1.12rem system-ui,sans-serif;flex:1}
  .th-pave>summary .th-ouvre{font-size:1.1rem;transition:transform .2s}
  .th-pave[open]>summary .th-ouvre{transform:rotate(90deg)}
  .th-corps{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px}
  .th-corps .home-etape{grid-column:1/-1;margin:4px 0 0}
  .th-corps .home-mode-button{padding:14px}
  .th-fin{grid-column:1/-1}
  .th-super{grid-column:1/-1}
  .th-revoir-carte{max-width:760px;max-height:86vh;overflow:auto}
  .th-revoir-btns{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 12px}
  .th-revoir-liste{padding-left:22px}.th-revoir-liste li{margin:0 0 10px}
  .th-revoir-liste .rv-q{display:block}.th-revoir-liste .rv-r{display:block;color:#1e7a3c;font-weight:600}.th-revoir-liste .rv-t{display:block;font-size:.8em;opacity:.65}
  .th-revoir .home-mode-button{background:#5b6b7a}
  .th-super-tete{margin:0 0 8px;text-align:center}
  .th-super-choix{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
  .th-super-choix .home-mode-button{padding:14px;font-size:1rem}
  .th-super .home-mode-button{padding:18px;font-size:1.05rem}
  @media (max-width:900px){.th-corps{grid-template-columns:1fr}}
  @media (max-width:520px){.th-pave>summary .th-img{width:44px;height:44px;flex-basis:44px}.th-pave>summary .th-titre{font-size:1rem}}`;
  document.head.appendChild(st);

  const plat = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  /* (29 déc. 2026, essai retiré le même jour : pas de nom de diaporama ajouté automatiquement devant les questions, règle de
     Stéphane du 23 déc. ; les questions qui manquent de référence sont récrites une par une dans l'atelier.) */
  const CTXQ = new Map();
  const noteCtx = (L, nom) => { if (nom) (L || []).forEach((x) => { const k = plat(x && (x.q || x[0])); if (k && !CTXQ.has(k)) CTXQ.set(k, nom); }); };
  const ctxify = (R) => R.forEach((q) => {
    if (!q || !/>Question de culture</.test(q.enonce || '') || /mm-ctx/.test(q.enonce)) return;
    const txt = plat(String(q.enonce).replace(/<span class="mm-cours">[^<]*<\/span>/, '')), n = CTXQ.get(txt);
    /* la question nomme déjà le diaporama (« pourquoi est-ce que l'écrivain Voltaire… ») : rien à ajouter */
    const sans = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (n && sans(plat(n)).split(/[^a-z0-9]+/).filter((m) => m.length > 3).some((m) => sans(txt).includes(m))) return;
    if (n) q.enonce = String(q.enonce).replace('>Question de culture<', `>Question de culture<span class="mm-ctx"> · diaporama : ${String(n).replace(/[<>]/g, '')}</span><`);
  });
  const estExercice = (e) => !e.savant && !e.prolongement && !e.bilan && !e.bilanTexte && !e.quizCours && !e.avenir && !e.themes && !e.oral && !e.mix && !e.rapide && !e.culture && !e.bilanQuiz && !(e.quiz && !e.gen && RICHE);
  const sortesCachees = () => { try { const v = localStorage.getItem(`mnemo-affichage-prolongements-${APP}`); return JSON.parse(v == null ? (localStorage.getItem('mnemo-affichage-prolongements') || '[]') : v); } catch (e) { return []; } };   /* 30 déc. 2026 : un choix par appli */
  const sorteFilm = (f) => {
    if (f.sorte) return f.sorte;
    const sv = (SAVANTS || []).find((x) => x.id === f.savant) || {};
    if (sv.sorte) return sv.sorte;
    if (/^sav-li-/.test(f.savant || f.quiz || '') || f.prolongement) return 'lecture';
    if (APP === 'sciences' && (f.savant === 'moulin' || f.jeu === 'moulin')) return 'technologie';
    return sv.oeuvre ? 'oeuvre' : 'personnage';
  };
  /* la petite image du thème : le portrait du premier diaporama (en vignette de 120 pixels) */
  const vignette = (src) => {
    src = String(src || ''); if (!src) return '';
    if (/Special:FilePath/.test(src)) return src.replace(/([?&]width=)\d+/, '$1120').replace(/(Special:FilePath\/[^?]+)$/, '$1?width=120');
    let m = src.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/([0-9a-f])\/([0-9a-f]{2})\/([^/?#]+)$/);
    if (m) return `${m[1]}/thumb/${m[2]}/${m[3]}/${m[4]}/120px-${m[4]}${/\.svg$/i.test(m[4]) ? '.png' : ''}`;
    m = src.match(/^(https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/thumb\/.+\/)\d+px-([^/]+)$/);
    if (m) return `${m[1]}120px-${m[2]}`;
    return src;
  };

  function themes(cls, partie) {
    const cleCours = `${cls}-${partie}`, L = PARCOURS[partie]; if (!L) return [];
    if (!RICHE) return themesSimples(cls, partie, L);
    const regles = (typeof THEMES_MOTS !== 'undefined' && THEMES_MOTS[cleCours]) || null;
    const ids = regles ? regles.map(([id]) => id) : L.filter((e) => e.classes.includes(cls) && estExercice(e)).map((e) => e.jeu);
    const themeDe = (x) => { if (!regles) return null; const t = String(x.q || '').replace(/<[^>]+>/g, ' ') + ' ' + String(x.r || ''); const f = regles.find(([, re]) => re.test(t)); return f ? f[0] : null; };
    const PLUS = (typeof QUIZ_THEMES_PLUS !== 'undefined' && QUIZ_THEMES_PLUS) || {};
    return ids.map((id) => {
      const k = L.findIndex((e) => e.jeu === id && e.classes.includes(cls)); if (k < 0) return null;
      const th = L[k], titre = String(th.titre).replace(/\s*\((6e|5e|4e|3e|CE1|CE2|CM1|CM2)\)\s*$/, '');
      const films = []; for (let j = k + 1; j < L.length && (L[j].savant || L[j].prolongement); j++) if (L[j].classes.includes(cls)) films.push(j);
      const filmsInfo = films.map((j) => L[j]).map((f) => {
        const sv = (SAVANTS || []).find((x) => x.id === f.savant) || {};
        const mots = plat(`${sv.nom || ''} ${f.titre || ''}`).split(/[^a-zàâçéèêëîïôûùüœ]+/).filter((m) => m.length > 4 && !/^(œuvre|oeuvre|métier|diaporama|questions|loisir)$/.test(m));
        const li = /^(sav-)?li-/.test(f.savant || f.quiz || '') || !!f.prolongement, qq = QUIZ[f.quiz || f.savant] || [];
        if (!li) noteCtx(qq, sv.nom || f.titre);
        return { sorte: sorteFilm(f), q: qq, mots, portrait: sv.portrait && sv.portrait.src, li };
      });
      const vus = new Set();
      const filmQ = filmsInfo.filter((f) => !f.li).flatMap((f) => f.q);
      const q2 = [...(QUIZ[`cult-${cleCours}`] || []).filter((x) => themeDe(x) === id), ...filmQ, ...(QUIZ[cleCours] || []).filter((x) => themeDe(x) === id && estCulture(x))]
        .filter((x) => { const t = plat(x.q || x[0]); if (!t || vus.has(t)) return false; vus.add(t); return true; });
      const q1 = (QUIZ[cleCours] || []).filter((x) => themeDe(x) === id && !estCulture(x) && !vus.has(plat(x.q || x[0])));
      if (q1.length) { QUIZ[`t1-${id}`] = q1; NOTION_QUIZ[`t1-${id}`] = titre; }
      if (q2.length) { QUIZ[`cult-t2-${id}`] = q2; NOTION_QUIZ[`cult-t2-${id}`] = `Culture : ${titre}`; }
      const g = GEN[th.gen || th.jeu], plus = PLUS[th.jeu] || {};
      const banque = ((g && g.banque) || []).filter((x) => typeof x.r === 'number' || Array.isArray(x.f)).filter((x) => !q1.some((y) => y.q === x.q));
      const pools = {
        c1: [...q1, ...banque.filter((x) => !x.n)], c2: banque.filter((x) => x.n), c3: [...(plus.cours || [])],
        u1: filmsInfo.filter((f) => !f.li).flatMap((f) => f.q.map((x) => ({ x, sorte: f.sorte }))),
        u2: (QUIZ[`cult-${cleCours}`] || []).filter((x) => themeDe(x) === id), u3: [...(plus.culture || [])], filmsInfo,
      };
      const image = (filmsInfo.find((f) => f.portrait && !f.li) || filmsInfo.find((f) => f.portrait) || {}).portrait || '';
      return { id, k, titre, films, pools, image };
    }).filter(Boolean);
  }
  function themesSimples(cls, partie, L) {
    return L.map((e, k) => ({ e, k })).filter(({ e }) => e.classes.includes(cls) && estExercice(e)).map(({ e: th, k }) => {
      const films = []; for (let j = k + 1; j < L.length && (L[j].savant || L[j].prolongement); j++) if (L[j].classes.includes(cls)) films.push(j);
      const filmsInfo = films.map((j) => L[j]).map((f) => {
        const sv = (SAVANTS || []).find((x) => x.id === f.savant) || {};
        const mots = plat(`${sv.nom || ''} ${f.titre || ''}`).split(/[^a-zàâçéèêëîïôûùüœ]+/).filter((m) => m.length > 4 && !/^(œuvre|oeuvre|métier|diaporama|questions|loisir)$/.test(m));
        const li = /^(sav-)?li-/.test(f.savant || f.quiz || '') || !!f.prolongement, qq = (typeof QUIZ !== 'undefined' && QUIZ[f.quiz || f.savant]) || sv.questions || [];
        if (!li) noteCtx(qq, sv.nom || f.titre);
        return { sorte: sorteFilm(f), q: qq, mots, portrait: sv.portrait && sv.portrait.src, li };
      });
      const titre = String(th.titre).replace(/\s*\((6e|5e|4e|3e|CE1|CE2|CM1|CM2|CE|CM|6e – 5e|4e – 3e)\)\s*$/, '');
      const image = (filmsInfo.find((f) => f.portrait && !f.li) || filmsInfo.find((f) => f.portrait) || {}).portrait || '';
      return { id: th.jeu, k, titre, films, gen: th.gen, quizEx: !th.gen && th.quiz ? th.quiz : null, image, pools: { c1: [], c2: [], c3: [], u1: filmsInfo.flatMap((f) => f.q.map((x) => ({ x, sorte: f.sorte }))), u2: [], u3: [], filmsInfo } };
    });
  }
  const bouton = (cl, attrs, nom, titre) => `<button type="button" class="home-mode-button${cl}" ${attrs}><span class="label"><strong>${nom}</strong><br>${titre}</span></button>`;
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  const lienDiapo = (tid, sid) => { const D = (typeof LIENS_DIAPOS !== 'undefined' && LIENS_DIAPOS) || {}; return tid && sid ? D[`${tid}|${sid}`] || null : null; };
  /* le diaporama, tel qu'on le voit depuis ce thème : l'introduction avant le premier mot, la conclusion à la fin, dite
     sur le portrait (les volets se referment d'abord), puis la pause finale habituelle */
  /* un diaporama écrit pour suivre un exercice commence souvent par « Tu viens d'étudier… » et finit par « Dans l'exercice
     suivant… » : remis ailleurs, ces phrases seraient fausses. On les rend neutres (« À l'école, on étudie… »), on retire
     l'annonce de l'exercice suivant, et c'est l'introduction propre au thème qui fait le lien. */
  const VERBES_ECOLE = { étudier: 'étudie', voir: 'voit', apprendre: 'apprend', découvrir: 'découvre', travailler: 'travaille', revoir: 'revoit', parler: 'parle', calculer: 'calcule', faire: 'fait', lire: 'lit', écrire: 'écrit', programmer: 'programme', construire: 'construit', analyser: 'analyse', résoudre: 'résout', compter: 'compte' };
  function neutralise(t) {
    return String(t)
      .replace(/Tu viens d(?:e |')(étudier|voir|apprendre|découvrir|travailler|revoir|parler|calculer|faire|lire|écrire|programmer|construire|analyser|résoudre|compter)\b([^.!?]*[.!?])/g, (m, v, reste) => `À l'école, on ${VERBES_ECOLE[v]}${reste.replace(/(^|\s)à te(?=\s)/g, '$1à se').replace(/(^|\s)te (?=[a-zéèêàâîôû])/g, '$1se ').replace(/ et de (programmer|construire|calculer)\b/g, (x, w) => ` et on ${VERBES_ECOLE[w]}`)}`)
      .replace(/,\s*comme tu viens de le faire/g, ', comme on le fait à l\'école')
      .replace(/\s*Tu vas le découvrir juste après\s*!/g, '')
      .replace(/le poème que tu as appris/g, 'un poème très célèbre')
      .replace(/\s*Dans l'exercice suivant[^.!?]*[.!?]/g, '');
  }
  function avecLien(sav, tid, rappel) {
    const L = sav && lienDiapo(tid, sav.id); if (!L && !rappel) return sav;
    if (!L) return { ...sav, texte: neutralise(sav.texte || '') };
    const t = neutralise(sav.texte || ''), m = t.match(/\[retour[^\]]*\]\s*$/);
    const corps = m ? t.slice(0, m.index) : t, fin = m ? m[0] : '[retour | 4]';
    return { ...sav, texte: `${L.intro ? `${L.intro} ` : ''}${corps}${L.fin ? ` [retour | 0] ${L.fin} ` : ' '}${fin}`, lienDe: tid };
  }
  let THEMES_PAR_PARTIE = {};
  function dessineThemes() {
    const cls = classeAccueil, C = CLASSES.find((c) => c.id === cls);
    const bascule = () => `<div class="th-bascule">Présentation : <button type="button" data-vue="theme" class="${vue() === 'theme' ? 'on' : ''}">par thèmes</button><button type="button" data-vue="etapes" class="${vue() === 'etapes' ? 'on' : ''}">par étapes</button></div>`;
    PARTIES.forEach((partie) => {
      const zone = document.querySelector(`[data-liste="${partie}"]`); if (!zone) return;

      const T = themes(cls, partie); if (!T.length) return;
      THEMES_PAR_PARTIE[partie] = T;
      const L = PARCOURS[partie];
      const caseFilmDe = (p, j) => { const LL = PARCOURS[p]; return LL[j].savant ? diapoCaseAccueil(LL[j], p, j) : (typeof prolongCaseAccueil === 'function' ? prolongCaseAccueil(LL[j], p, j) : ''); };
      const caseFilm = (j) => caseFilmDe(partie, j);
      /* 29 déc. 2026 (Stéphane : « au moins 4 prolongements culturels par pavé… si tu en anticipes un, au moment où il arrive
         dans un autre, rappel ») : RAPPELS_THEMES (dans app.js) ajoute à un thème des diaporamas d'autres niveaux, plus anciens
         (rappels) ou plus avancés (anticipés). Un diaporama porte l'étiquette « Rappel » partout où l'élève l'a déjà pu voir
         à un niveau précédent, même à sa place d'origine s'il a été anticipé plus tôt. Une entrée « partie:id » va chercher
         un diaporama d'une autre partie (ex. les thèmes « Écrire », qui n'en ont pas en propre). */
      const ORDRE = CLASSES.map((c) => c.id), ic = ORDRE.indexOf(cls);
      const RAPT = (typeof RAPPELS_THEMES !== 'undefined' && RAPPELS_THEMES) || {};
      const RAP = RAPT[`${cls}-${partie}`] || {};
      const idDe = (e) => e && (e.savant || e.quiz);
      const premier = new Map();
      const cleP = (p, id) => `${p}:${id}`;
      const ref = (x) => { const m = /^([a-z]+):(.+)$/.exec(x); return m && PARCOURS[m[1]] ? [m[1], m[2]] : [partie, x]; };
      PARTIES.forEach((p) => (PARCOURS[p] || []).forEach((e) => { const id = idDe(e); if (id && (e.savant || e.prolongement)) { const n = ORDRE.indexOf(e.classes[0]), k = cleP(p, id); if (!premier.has(k) || n < premier.get(k)) premier.set(k, n); } }));
      ORDRE.forEach((c, n) => PARTIES.forEach((p0) => Object.values(RAPT[`${c}-${p0}`] || {}).forEach((ls) => ls.forEach((x) => { const [p, id] = (/^([a-z]+):(.+)$/.exec(x) || [0, p0, x]).slice(1); const k = cleP(p, id); if (premier.has(k) && n < premier.get(k)) premier.set(k, n); }))));
      const rappels = (t) => (RAP[t.id] || []).map((x) => { const [p, id] = ref(x); return [p, (PARCOURS[p] || []).findIndex((e) => idDe(e) === id)]; })
        .filter(([p, j], n, A) => j >= 0 && !(p === partie && t.films.includes(j)) && A.findIndex(([q, k]) => q === p && k === j) === n);
      /* 29 déc. 2026 (Stéphane : « sur les diaporamas existants, il faut les adapter en faisant le rapport avec les parties
         nouvelles où ils figurent… ce n'est pas tout à fait les mêmes diaporamas selon la perspective ») : un diaporama
         remis dans un autre thème y reçoit sa propre introduction et sa propre conclusion (LIENS_DIAPOS, dans
         liens-diapos.js de chaque appli), et sous son titre, l'angle sous lequel on le regarde ici. */
      const caseRappelDe = (p, j, t) => {
        const id0 = idDe(PARCOURS[p][j]), L = t && lienDiapo(t.id, id0);
        const n = premier.get(cleP(p, id0));
        let html = caseFilmDe(p, j);
        const estRappel = t && !(p === partie && t.films.includes(j));
        if (estRappel) html = html.replace('data-savant-voir=', 'data-rappel="1" data-savant-voir=');
        if (L) {
          html = html.replace('data-savant-voir=', `data-lien="${esc(t.id)}" data-savant-voir=`);
          if (L.angle) html = html.replace(/<span class="sav-sous">[\s\S]*?<\/span>/, `<span class="sav-sous">${esc(L.angle)}</span>`);
        }
        if (n == null || n >= ic) return html;
        return html.replace('<div class="sav-corps">', `<div class="sav-corps"><span class="th-rappel-et">🔁 Rappel · ${CLASSES[n].nom}</span>`);
      };
      const caseRappel = (j, t) => caseRappelDe(partie, j, t);
      let html = `<p class="home-etape" style="grid-column:1/-1"><strong>${T.length} thèmes</strong> : ${RICHE ? 'ouvre un thème pour faire son exercice, voir ses diaporamas, lire son bilan et jouer ses trois quiz' : 'ouvre un thème pour faire son exercice et voir ses diaporamas'}. Puis, pour finir, le super quiz mélange toute la partie.</p>`;
      html += T.map((t, i) => {
        const img = t.image ? `<img class="th-img" src="${esc(vignette(t.image))}" alt="" loading="lazy" onerror="this.outerHTML='<span class=&quot;th-img th-img-vide&quot;>📘</span>'" />` : '<span class="th-img th-img-vide">📘</span>';
        return `<details class="th-pave" data-th="${t.id}"><summary>${img}<span class="th-num">Thème ${i + 1}</span><span class="th-titre">${t.titre}</span><span class="th-ouvre">▸</span></summary><div class="th-corps">
          <p class="home-etape"><strong>Apprendre</strong> : l'exercice, avec des questions de plus en plus difficiles${t.films.length || rappels(t).length ? ', puis les diaporamas du thème' : ''}.</p>
          ${bouton('', `data-partie-ex="${partie}" data-k="${t.k}" data-nom="Exercice"`, 'Exercice', t.titre)}${t.films.map((j) => caseRappel(j, t)).join('')}${rappels(t).map(([p, j]) => caseRappelDe(p, j, t)).join('')}
          ${!RICHE ? '' : `${chapitres(t.id).length ? `<p class="home-etape"><strong>Retenir</strong> : le bilan du thème (cours et culture). Les phrases en rouge sont l'essentiel ; le reste les prolonge.</p>
          <div class="th-fin">${bouton(' bilan bilan-lire', `data-th-bilan="${partie}|${t.id}"`, 'Bilan du thème', `${t.titre} : le cours et la culture`)}</div>` : ''}
          <p class="home-etape"><strong>Vérifier</strong> : trois quiz de plus en plus longs et difficiles, sur le cours et sur la culture que tu as choisie en haut de la page.</p>
          ${bouton(' bilan quiz', `data-th-niv="${partie}|${t.id}|1"`, 'Quiz niveau 1', '10 questions : l\'essentiel')}
          ${bouton(' bilan quiz', `data-th-niv="${partie}|${t.id}|2"`, 'Quiz niveau 2', '20 questions : plus de détails')}
          <div class="th-fin">${bouton(' bilan quiz', `data-th-niv="${partie}|${t.id}|3"`, 'Quiz niveau 3', '30 questions : tout le thème')}</div>`}
        </div></details>`;
      }).join('');
      /* les exercices qui ne sont pas des thèmes (la frise, les cartes muettes, la carte du monde antique), avec les
         diaporamas qui les suivent : un dernier pavé « Repères », pour qu'aucun ne disparaisse de l'accueil */
      const ids = new Set(T.map((t) => t.id)), filmsVus = new Set(T.flatMap((t) => t.films));
      const reperes = L.map((e, k) => ({ e, k })).filter(({ e }) => e.classes.includes(cls) && estExercice(e) && !ids.has(e.jeu));
      const filmsSeuls = L.map((e, k) => ({ e, k })).filter(({ e, k }) => e.classes.includes(cls) && (e.savant || e.prolongement) && !filmsVus.has(k));
      if (reperes.length || filmsSeuls.length) {
        html += `<details class="th-pave" data-th="reperes"><summary><span class="th-img th-img-vide">🧭</span><span class="th-num">Repères</span><span class="th-titre">${reperes.length ? reperes.map(({ e }) => String(e.titre).replace(/\s*\((6e|5e|4e|3e|CE1|CE2|CM1|CM2)\)\s*$/, '')).join(' ; ') : 'Pour aller plus loin'}</span><span class="th-ouvre">▸</span></summary><div class="th-corps">
          <p class="home-etape"><strong>S'entraîner</strong> : les repères à connaître, utiles dans tous les thèmes.</p>
          ${reperes.map(({ e, k }) => bouton('', `data-partie-ex="${partie}" data-k="${k}" data-nom="Exercice"`, 'Exercice', String(e.titre).replace(/\s*\((6e|5e|4e|3e|CE1|CE2|CM1|CM2)\)\s*$/, ''))).join('')}
          ${filmsSeuls.map(({ k }) => caseFilm(k)).join('')}
        </div></details>`;
      }
      const cache = sortesCachees(), choisies = Object.keys(SORTES).filter((s) => !cache.includes(s));
      const sous = choisies.length ? `dans tous les thèmes : le cours, et la culture que tu as cochée (${choisies.map((s) => SORTES[s]).join(', ')})` : `le cours de tous les thèmes (tu n'as coché aucune culture en haut de la page)`;
      /* 29 déc. 2026 (demande de Stéphane) : le super quiz se joue en 20 questions, en 40, ou avec toutes les questions possibles */
      let nMax = 0; try { nMax = maxSuper(partie); } catch (e) {}
      const choix = [20, 40].filter((x) => !nMax || x < nMax);
      html += `<p class="home-etape" style="grid-column:1/-1"><strong>Pour finir</strong> : toute la partie, mélangée.</p><div class="th-super"><p class="th-super-tete"><strong>⭐ Super quiz</strong> — ${sous}. Combien de questions ?</p><div class="th-super-choix">${choix.map((x) => bouton(' bilan quiz', `data-th-super="${partie}|${x}"`, `${x} questions`, 'au hasard')).join('')}${nMax ? bouton(' bilan quiz', `data-th-super="${partie}|max"`, 'Le maximum', `toutes les questions possibles (${nMax})`) : ''}</div></div>`;
      { const nr = aRevoir(partie).length; html += `<div class="th-super th-revoir"><button type="button" class="home-mode-button bilan" data-th-revoir="${partie}"><span class="label"><strong>📋 Mes questions à revoir${nr ? ` (${nr})` : ''}</strong><br>${nr ? 'les questions ratées dans les exercices et les quiz de cette partie, pas encore réussies depuis' : 'aucune pour l\'instant : les questions que tu rates s\'ajouteront ici'}</span></button></div>`; }
      zone.innerHTML = html;
      completeImages(zone, T);
      try { const o = sessionStorage.getItem(`mnemo-th-${partie}`); if (o) { const d = zone.querySelector(`[data-th="${o}"]`); if (d) d.open = true; } } catch (e) {}
      zone.querySelectorAll('.th-pave').forEach((d) => d.addEventListener('toggle', () => { if (d.open) { zone.querySelectorAll('.th-pave').forEach((x) => { if (x !== d) x.open = false; }); try { sessionStorage.setItem(`mnemo-th-${partie}`, d.dataset.th); } catch (e) {} } }));
      zone.querySelectorAll('[data-partie-ex]').forEach((b) => b.addEventListener('click', () => {
        const pe = PARCOURS[b.dataset.partieEx] ? b.dataset.partieEx : partie, e = PARCOURS[pe][Number(b.dataset.k)]; /* un rappel peut venir d'une autre partie */
        if (e.savant) { diapoOuvreQuestions(e, pe); return; }
        if (e.bilanTexte) { ouvreBilanTexte(e, pe); return; }
        openGame({ ...e, partie: pe, titreComplet: `${C.nom} · ${PARTIES_NOM[pe]} · ${e.prolongement ? 'prolongement' : b.dataset.nom.toLowerCase()} : ${e.titre}` });
      }));
      zone.querySelectorAll('[data-savant-voir]').forEach((b) => b.addEventListener('click', () => diapoLance(avecLien(diapoSavant((PARCOURS[b.dataset.savantVoir] || L)[Number(b.dataset.k)].savant), b.dataset.lien, b.dataset.rappel === '1'), { depuis: 'parcours' })));
      zone.querySelectorAll('[data-th-bilan]').forEach((b) => b.addEventListener('click', () => {
        const [, id] = b.dataset.thBilan.split('|'), t = T.find((x) => x.id === id);
        if (!ouvreBilan(partie, id, t.titre)) return;
        const pied = document.querySelector('#bilan-texte .bt-pied');
        if (pied) { pied.innerHTML = '<button type="button" class="primary-button bt-quiz">J\'ai lu : Quiz niveau 1 →</button>'; pied.querySelector('.bt-quiz').addEventListener('click', () => { fermeBilanTexte(); lanceNiveau(partie, t, 1); }); }
      }));
      zone.querySelectorAll('[data-th-niv]').forEach((b) => b.addEventListener('click', () => { const [, id, n] = b.dataset.thNiv.split('|'); lanceNiveau(partie, T.find((x) => x.id === id), Number(n)); }));
      zone.querySelectorAll('[data-th-revoir]').forEach((b) => b.addEventListener('click', () => ouvreRevoir(b.dataset.thRevoir)));
      zone.querySelectorAll('[data-th-super]').forEach((b) => b.addEventListener('click', () => { const v = b.dataset.thSuper.split('|')[1]; lanceSuper(partie, v === 'max' ? 'max' : Number(v) || NB_SUPER); }));
    });
    document.querySelectorAll('.th-bascule [data-vue]').forEach((b) => b.addEventListener('click', () => { try { localStorage.setItem(CLE_VUE, b.dataset.vue); } catch (e) {} dessinePortail(); }));
    function lanceNiveau(partie, t, n) {
      const cle = `niv-${t.id}-${n}`;
      NIVEAUX[cle] = { t, n }; QUIZ[cle] = QUIZ[cle] || [{ q: '·', r: '·', f: ['·'] }];
      const nb = [10, 20, 30][n - 1];
      const consigne = `<strong>Quiz niveau ${n}</strong>, sur le thème « ${t.titre} » : ${nb} questions${n === 1 ? ' sur l\'essentiel' : n === 2 ? ', avec plus de détails' : ' sur tout le thème'}. Les questions de culture portent sur ce que tu as choisi en haut de la page. Si tu te trompes, tu as droit à un deuxième essai. Chaque bonne réponse du premier coup vaut 1 point.`;
      openGame({ jeu: `${classeAccueil}-${cle}`, quiz: cle, n: nb, quizCours: true, partie, titre: `${t.titre} : quiz niveau ${n}`, titreComplet: `${C.nom} · ${PARTIES_NOM[partie]} · quiz niveau ${n} : ${t.titre}`, consigne });
    }
    function lanceSuper(partie, combien) {
      const T = THEMES_PAR_PARTIE[partie] || []; if (!T.length) return;
      const NB = combien === 'max' ? Math.max(1, maxSuper(partie)) : (combien || NB_SUPER);
      const cle = `super-${classeAccueil}-${partie}`;
      NIVEAUX[cle] = { super: true, T, partie }; QUIZ[cle] = QUIZ[cle] || [{ q: '·', r: '·', f: ['·'] }];
      const cache = sortesCachees(), choisies = Object.keys(SORTES).filter((s) => !cache.includes(s));
      const consigne = `<strong>Super quiz</strong> : ${combien === 'max' ? `Toutes les questions possibles (${NB})` : `${NB} questions tirées au hasard`} dans tous les thèmes de la partie « ${PARTIES_NOM[partie]} ». ${choisies.length ? `Les questions de culture portent sur ce que tu as coché en haut de la page : ${choisies.map((s) => SORTES[s]).join(', ')}.` : 'Tu n\'as coché aucune culture en haut de la page : toutes les questions portent sur le cours.'} Si tu te trompes, tu as droit à un deuxième essai.`;
      openGame({ jeu: `${classeAccueil}-${cle}`, quiz: cle, n: NB, quizCours: true, partie, titre: `${PARTIES_NOM[partie]} : super quiz`, titreComplet: `${C.nom} · ${PARTIES_NOM[partie]} · super quiz`, consigne });
    }
  }
  /* un thème sans diaporama : sa petite image vient d'une question de son exercice qui a une image (images-quiz.json) */
  let IMQ = null;
  const platQ = (t) => String(t == null ? '' : t).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const srcImage = (f) => (/^https?:/.test(f) ? f : /^images\//.test(f) ? f : `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(String(f).replace(/ /g, '_'))}?width=120`);
  function completeImages(zone, T) {
    const vides = [...zone.querySelectorAll('.th-pave')].filter((d) => d.querySelector('.th-img-vide'));
    if (!vides.length) return;
    (IMQ || (IMQ = fetch('images-quiz.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : [])).catch(() => []))).then((L) => {
      const M = new Map(); (Array.isArray(L) ? L : []).forEach((x) => { if (x && x.q && x.d && x.d[0] && !/\.svg$/i.test(x.d[0][0]) && !M.has(x.q)) M.set(x.q, x.d[0][0]); });
      vides.forEach((d) => {
        const t = T.find((x) => x.id === d.dataset.th); if (!t) return;
        const q = [...t.pools.c1, ...t.pools.c2, ...t.pools.c3].map((x) => M.get(platQ(x.q))).find(Boolean);
        const sp = d.querySelector('.th-img-vide'); if (q && sp) sp.outerHTML = `<img class="th-img" src="${esc(srcImage(q))}" alt="" loading="lazy" onerror="this.outerHTML='<span class=&quot;th-img th-img-vide&quot;>📘</span>'" />`;
      });
    });
  }
  /* le bilan d'un thème (fiche bilan) : ouvert depuis le pavé du thème, ou depuis le bouton 📖 du bandeau (passerelles.js) */
  function ouvreBilan(partie, id, titre) {
    const parties = chapitres(id); if (!parties.length) return false;
    const t = { titre };
    BILANS[`btt-${id}`] = { titre: t.titre, intro: '<span class="bt-socle">Les phrases écrites ainsi</span> sont l\'essentiel, celui du quiz niveau 1. Le reste les prolonge, pour les niveaux 2 et 3.', parties };
    ouvreBilanTexte({ jeu: `btt-${id}`, bilanTexte: `btt-${id}`, classes: [], approfondi: true }, partie);
    return true;
  }
  function chapitres(id) {
    if (typeof CHAPITRES_APPROFONDIS === 'undefined') return [];
    const ch = (sorte) => { const page = Object.keys(CHAPITRES_APPROFONDIS).find((k) => CHAPITRES_APPROFONDIS[k][sorte] && CHAPITRES_APPROFONDIS[k][sorte][id]); return page ? CHAPITRES_APPROFONDIS[page][sorte][id] : null; };
    return [ch('cours'), ch('culture')].filter(Boolean);
  }

  /* LA FABRICATION DES QUIZ : niveaux d'un thème, et super quiz de la partie */
  const NIVEAUX = {};
  const qPrec = questionsQuiz;
  const BANQUES = new Set(); Object.values((typeof GEN !== 'undefined' && GEN) || {}).forEach((g) => g && Array.isArray(g.banque) && g.banque.forEach((x) => BANQUES.add(x)));
  const tire = (L, k) => shuffle(L.slice()).slice(0, Math.max(0, k));
  /* une question de culture qui ne vient pas directement d'un diaporama : on la rattache au diaporama dont elle parle */
  const sorteParMots = (x, filmsInfo) => { const tx = plat(`${x.q} ${x.r}`); const f = filmsInfo.find((fi) => fi.mots.some((m) => tx.includes(m))); return f ? f.sorte : null; };
  function fabrique(C, U, titreNotion, longues) {
    const fab = (L, culture) => {
      const ban = L.filter((x) => BANQUES.has(x));
      const aut = L.filter((x) => !ban.includes(x));
      QUIZ.__niv = aut; const La = aut.length ? qPrec('__niv', aut.length) : []; delete QUIZ.__niv;
      const Lb = ban.map((x) => { const b = depuisBanque(x, titreNotion(x)); return { ...b, enonce: `<span class="mm-cours">Question de cours</span>${b.enonce}`, court: String(x.q).replace(/<[^>]+>/g, '') }; });
      const R = [...La, ...Lb];
      if (culture) R.forEach((q) => { q.enonce = String(q.enonce).replace('>Question de cours<', '>Question de culture<'); });
      return R;
    };
    const R = shuffle([...fab(C, false), ...fab(U, true)]);
    if (longues) R.forEach((q) => { const lg = approfondiDe(q); if (lg) q.explication = lg; q.approfondie = true; });
    return R;
  }
  /* 30 déc. 2026 : le super quiz (corrections.js) fabrique une question isolée comme l'appli le fait dans ses quiz */
  window.MNEMO_FABRIQUE = (x, culture) => fabrique(culture ? [] : [x], culture ? [x] : [], () => '', false);
  questionsQuiz = function (cle, n) {
    const spec = NIVEAUX[cle]; if (!spec) return qPrec(cle, n);
    const cache = sortesCachees(), permise = (so) => !cache.includes(so || 'personnage');
    if (spec.super) return superQuiz(spec, n, permise);
    if (spec.revoir) return shuffle(aRevoir(spec.partie).map((x) => { try { return JSON.parse(x.q); } catch (e) { return null; } }).filter(Boolean)).slice(0, n);
    const { t, n: niv } = spec, P = t.pools;
    const cours = [...P.c1, ...(niv >= 2 ? P.c2 : []), ...(niv >= 3 ? P.c3 : [])];
    const vus = new Set(cours.map((x) => plat(x.q)));
    const culture = [...P.u1.filter((o) => permise(o.sorte)).map((o) => o.x), ...(niv >= 2 ? P.u2.filter((x) => permise(sorteParMots(x, P.filmsInfo))) : []), ...(niv >= 3 ? P.u3.filter((x) => permise(sorteParMots(x, P.filmsInfo))) : [])]
      .filter((x) => { const k = plat(x.q); if (!k || vus.has(k)) return false; vus.add(k); return true; });
    let nu = Math.min(culture.length, Math.round(n / 3)), nc = Math.min(cours.length, n - nu);
    nu = Math.min(culture.length, n - nc);
    return fabrique(tire(cours, nc), tire(culture, nu), () => NOTION_QUIZ[`t1-${t.id}`] || t.titre, false);
  };
  /* toutes les questions de culture d'une partie, rangées par sorte (personnage, œuvre, métier, technologie, loisir, lecture) :
     celles des diaporamas, celles des quiz de culture des thèmes, et la batterie écrite pour le super quiz (CULTURE_SUPER) */
  function cultureParSorte(T, partie, cls, permise, vus = new Set()) {
    const tousFilms = T.flatMap((t) => t.pools.filmsInfo);
    const parSorte = {};
    const range = (x, so) => { const k = plat(x.q); if (!k || vus.has(k) || !permise(so)) return; vus.add(k); (parSorte[so || 'personnage'] = parSorte[so || 'personnage'] || []).push(x); };
    tousFilms.forEach((f) => f.q.forEach((x) => range(x, f.sorte)));
    T.forEach((t) => [...t.pools.u2, ...t.pools.u3].forEach((x) => range(x, sorteParMots(x, tousFilms))));
    (QUIZ[`cult-${cls}-${partie}`] || []).forEach((x) => range(x, sorteParMots(x, tousFilms)));
    if (!RICHE) (PARCOURS[partie] || []).filter((e) => e.culture && e.quiz && e.classes.includes(cls)).forEach((e) => (QUIZ[e.quiz] || []).forEach((x) => range(x, sorteParMots(x, tousFilms))));
    const B = (typeof CULTURE_SUPER !== 'undefined' && CULTURE_SUPER[`${cls}-${partie}`]) || {};
    Object.keys(B).forEach((so) => (B[so] || []).forEach((x) => range(x, so)));
    return parSorte;
  }
  /* le super quiz : du cours de tous les thèmes ; un tiers de culture, réparti entre les sortes cochées */

  /* 29 déc. 2026 (demande de Stéphane) : LES QUESTIONS À REVOIR, comme dans le super quiz. Chaque question ratée au premier
     essai, dans un exercice ou un quiz, est gardée sur cet appareil (localStorage), avec sa partie et son niveau ; dès
     qu'elle est réussie du premier coup, elle sort de la liste. Le bouton « 📋 Mes questions à revoir », en fin de
     partie, montre la liste (question et bonne réponse) et permet de les rejouer. */
  const CLE_REVOIR = `mnemo-revoir-${APP}`;
  const litRevoir = () => { try { return JSON.parse(localStorage.getItem(CLE_REVOIR) || '{}') || {}; } catch (e) { return {}; } };
  const ecritRevoir = (R) => { try { localStorage.setItem(CLE_REVOIR, JSON.stringify(R)); } catch (e) { /* plein : on oublie les plus anciennes */ const K = Object.keys(R).sort((a, b) => (R[a].d || 0) - (R[b].d || 0)); K.slice(0, Math.ceil(K.length / 3)).forEach((k) => delete R[k]); try { localStorage.setItem(CLE_REVOIR, JSON.stringify(R)); } catch (e2) {} } };
  function aRevoir(partie) { const R = litRevoir(); return Object.values(R).filter((x) => x.cls === classeAccueil && (!partie || x.partie === partie)).sort((a, b) => b.d - a.d); }
  const texteQ = (q) => plat(q.court || q.enonce || q.voix || '').replace(/^question de (cours|culture)\s*/, '');
  if (typeof repondu === 'function' && typeof game !== 'undefined') {
    const avantRep = repondu;
    repondu = function (juste) {
      try {
        const q = game.questions[game.index], cg = typeof currentGame !== 'undefined' ? currentGame : null;
        const k = texteQ(q).slice(0, 200);
        if (k && cg && cg.partie) {
          const R = litRevoir();
          if (juste && game.essais === 0) { if (R[k]) { delete R[k]; ecritRevoir(R); } }
          else if (!(cg.quiz && NIVEAUX[cg.quiz] && NIVEAUX[cg.quiz].revoir && R[k])) {
            const ser = JSON.stringify(q, (key, v) => (typeof v === 'function' ? undefined : v));
            if (ser && ser.length < 20000) { R[k] = { q: ser, cls: classeAccueil, partie: cg.partie, titre: cg.titre || '', question: String(q.court || q.enonce || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/^\s*Question de (cours|culture)\s*/, '').trim().slice(0, 300), bonne: String(q.rep != null ? q.rep : q.bonne != null ? q.bonne : '').replace(/<[^>]+>/g, ''), d: Date.now() }; ecritRevoir(R); }
          }
        }
      } catch (e) { console.warn(e); }
      return avantRep.apply(this, arguments);
    };
  }
  function ouvreRevoir(partie) {
    let M = document.getElementById('th-revoir-modal');
    if (!M) {
      M = document.createElement('div'); M.id = 'th-revoir-modal'; M.className = 'modal-backdrop';
      M.innerHTML = '<div class="modal-card th-revoir-carte"><div class="diapo-head"><h2>📋 Mes questions à revoir</h2><button type="button" class="diapo-x" aria-label="Fermer" title="Fermer">✕</button></div><div class="th-revoir-corps"></div></div>';
      document.body.appendChild(M);
      M.addEventListener('click', (e) => { if (e.target === M || e.target.closest('.diapo-x')) M.classList.add('hidden'); });
    }
    const L = aRevoir(partie), corps = M.querySelector('.th-revoir-corps');
    corps.innerHTML = !L.length
      ? '<p>Aucune question à revoir dans cette partie : bravo ! Les questions que tu rates dans les exercices et les quiz s\'ajouteront ici, jusqu\'à ce que tu les réussisses du premier coup.</p>'
      : `<p>${L.length} question${L.length > 1 ? 's' : ''} ratée${L.length > 1 ? 's' : ''} dans la partie « ${esc(PARTIES_NOM[partie] || partie)} », pas encore réussie${L.length > 1 ? 's' : ''} depuis. Relis la bonne réponse, puis rejoue-les : chaque question réussie du premier coup sort de la liste.</p>
        <div class="th-revoir-btns">${[10, 20].filter((x) => x < L.length).map((x) => `<button type="button" class="primary-button" data-rv="${x}">Rejouer ${x} questions</button>`).join('')}<button type="button" class="primary-button" data-rv="${L.length}">${L.length > 1 ? `Rejouer les ${L.length} questions` : 'Rejouer cette question'}</button></div>
        <ol class="th-revoir-liste">${L.map((x) => `<li><span class="rv-q">${esc(x.question)}</span><span class="rv-r">✔ ${esc(x.bonne)}</span>${x.titre ? `<span class="rv-t">${esc(x.titre)}</span>` : ''}</li>`).join('')}</ol>`;
    corps.querySelectorAll('[data-rv]').forEach((b) => b.addEventListener('click', () => {
      M.classList.add('hidden');
      const n = Number(b.dataset.rv), cle = `revoir-${classeAccueil}-${partie}`;
      NIVEAUX[cle] = { revoir: true, partie }; QUIZ[cle] = QUIZ[cle] || [{ q: '·', r: '·', f: ['·'] }];
      openGame({ jeu: `${classeAccueil}-${cle}`, quiz: cle, n, quizCours: true, partie, titre: `${PARTIES_NOM[partie]} : questions à revoir`, titreComplet: `${(CLASSES.find((c) => c.id === classeAccueil) || {}).nom || ''} · ${PARTIES_NOM[partie]} · questions à revoir`, consigne: `<strong>Questions à revoir</strong> : ${n} questions que tu avais ratées. Chaque question réussie du premier coup sort de ta liste. Si tu te trompes, tu as droit à un deuxième essai.` });
    }));
    M.classList.remove('hidden');
  }
  /* le nombre de questions du super quiz « maximum » : tout le cours et toute la culture cochée de la partie */
  function maxSuper(partie) {
    const T = THEMES_PAR_PARTIE[partie] || []; if (!T.length) return 0;
    const cache = sortesCachees(), permise = (so) => !cache.includes(so || 'personnage');
    const vus = new Set(); let nc = 0;
    T.forEach((t) => [...t.pools.c1, ...t.pools.c2, ...t.pools.c3].forEach((x) => { const k = plat(x.q); if (!k || vus.has(k)) return; vus.add(k); nc += 1; }));
    const P = cultureParSorte(T, partie, classeAccueil, permise, RICHE ? vus : new Set());
    const nu = Object.values(P).reduce((a, L) => a + L.length, 0);
    if (RICHE) return nc + nu;
    const gens = [...new Set(T.map((t) => t.gen).filter((g) => g && GEN[g]))];
    const listes = T.filter((t) => t.quizEx && QUIZ[t.quizEx]).reduce((a, t) => a + QUIZ[t.quizEx].length, 0);
    return nu + listes + 10 * gens.length;
  }
  function superQuiz(spec, n, permise) {
    const { T, partie } = spec, cls = classeAccueil;
    const notion = new Map();
    const cours = [], vus = new Set();
    T.forEach((t) => [...t.pools.c1, ...t.pools.c2, ...t.pools.c3].forEach((x) => { const k = plat(x.q); if (!k || vus.has(k)) return; vus.add(k); cours.push(x); notion.set(x, NOTION_QUIZ[`t1-${t.id}`] || t.titre); }));
    if (!RICHE) {
      const gens = [...new Set(T.map((t) => t.gen).filter((g) => g && GEN[g]))];
      const parS = cultureParSorte(T, partie, cls, permise, new Set());
      const so = Object.keys(parS).filter((x) => parS[x].length);
      let nu2 = so.length ? Math.round(n / 3) : 0; const U2 = []; const fl = so.map((x) => shuffle(parS[x].slice()));
      for (let i = 0; U2.length < nu2 && fl.some((f) => f.length); i = (i + 1) % fl.length) { const f = fl[i]; if (f.length) U2.push(f.pop()); }
      /* le cours : les exercices fabriqués par un générateur, et ceux qui sont des listes de questions (les lectures de MNEMOTEXTES) */
      const listes = T.filter((t) => t.quizEx && QUIZ[t.quizEx]).flatMap((t) => QUIZ[t.quizEx]);
      const nc2 = n - U2.length, nl = gens.length ? Math.min(listes.length, Math.round(nc2 * listes.length / (listes.length + 10 * gens.length))) : Math.min(listes.length, nc2);
      const ng = gens.length ? nc2 - nl : 0;
      const C2 = ng ? fabriqueQuestions({ mix: gens, n: ng }) : [];
      QUIZ.__super = shuffle(listes).slice(0, nl); const L2 = nl ? qPrec('__super', nl) : []; delete QUIZ.__super;
      QUIZ.__super = U2; const Q2 = U2.length ? qPrec('__super', U2.length) : []; delete QUIZ.__super;
      Q2.forEach((q) => { q.enonce = String(q.enonce).replace('>Question de cours<', '>Question de culture<'); });
      C2.push(...L2);
      return shuffle([...C2, ...Q2]);
    }
    const parSorte = cultureParSorte(T, partie, cls, permise, vus);
    const sortes = Object.keys(parSorte).filter((s) => parSorte[s].length);
    let nu = sortes.length ? Math.round(n / 3) : 0;
    const U = [];
    const files = sortes.map((s) => shuffle(parSorte[s].slice()));
    for (let i = 0; U.length < nu && files.some((f) => f.length); i = (i + 1) % files.length) { const f = files[i]; if (f.length) U.push(f.pop()); }
    nu = U.length;
    const nc = Math.min(cours.length, n - nu);
    return fabrique(tire(cours, nc), U, (x) => notion.get(x) || PARTIES_NOM[partie], false);
  }
  window.MNEMO_THEMES = { themes, NIVEAUX, chapitres, ouvreBilan, RICHE, compte: (cls, partie) => { const P = cultureParSorte(themes(cls, partie), partie, cls, () => true); const o = {}; Object.keys(SORTES).forEach((so) => { o[so] = (P[so] || []).length; }); return o; }, version: 'v1' };
  const avant = dessinePortail;
  dessinePortail = function () { avant.apply(this, arguments); try { dessineThemes(); } catch (e) { console.warn(e); } };
  try { dessinePortail(); } catch (e) {}
})();
