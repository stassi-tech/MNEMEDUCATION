/* ============================================================
   MNEMEDUCATION — affichage.js (v13, 28 déc. 2026 ; v13 : on garde l'inversion avec est-il, est-elle, a-t-il, a-t-elle, a-t-on ; v10 : v10 : sur le portail, pas de case seule au bout d'une rangée dans les groupes Bilan / Quiz ; v9 : plus d'inversion du sujet dans les questions (« est-ce que ») ; v8 : bouton « Suivant » en fin de partie pour continuer le parcours ; après un sans-faute, plus de « réponses qui t'ont échappé » ; v7 : v7 : le lien vers Mnemart va à mnemart.fr/peinturesculpture/, nouvelle adresse de l'application de peinture ; v6 : arrivée directe depuis le moteur de recherche du portail (?aller=…) ; v5 : les encarts bleus « Lire et voir » (fiche + petits diaporamas) ; v4 : étiquettes « Personnage », « Métier », « Loisir » et lien vers le diaporama de l'artiste dans Mnemart ; v2 : la technologie, en violet ; v3 : « Ton parcours » et quiz de culture selon le parcours choisi)
   Commun à toutes les applications. Deux choses, demandées par Stéphane :
   1. UN CODE COULEUR POUR LES PROLONGEMENTS, dans la liste des exercices :
        noir   = un personnage (savant, écrivain, personnage historique)
        rouge  = une œuvre d'art
        vert   = un métier
        violet = la technologie (inventions, machines, industrie)
        orange = un loisir
   2. LE CHOIX DE CE QUI APPARAÎT : au-dessus des listes, des cases à cocher. Celui qui ne veut que les exercices
      décoche tout ; celui qui veut les personnages mais pas les œuvres décoche « Œuvres d'art », etc.
      Le choix est gardé dans le navigateur et vaut pour toutes les applis Mneméducation.
   3. (v3) LE QUIZ DE CULTURE SUIT LE PARCOURS : ses questions ne portent que sur les sortes affichées. Le joueur est
      encouragé à garder le parcours complet : relier l'école à l'art, à la technologie, aux métiers, aux loisirs.
   Pourquoi un fichier à part : les six applis dessinent leurs listes de la même façon (cases « home-savant ») ;
   ce fichier les reconnaît après coup, sans toucher au programme de chaque appli.
   ============================================================ */
(function () {
  'use strict';
  if (/[?&]atelier=1/.test(location.search)) return;
  const SORTES = [
    { id: 'personnage', nom: 'Personnages', icone: '🎬' },
    { id: 'oeuvre', nom: 'Œuvres d\'art', icone: '🖼️' },
    { id: 'metier', nom: 'Métiers', icone: '🧰' },
    { id: 'technologie', nom: 'Technologie', icone: '⚙️' },
    { id: 'loisir', nom: 'Loisirs', icone: '⚽' },
    { id: 'lecture', nom: 'Lire et voir', icone: '📚' },
  ];
  /* v2 : les diaporamas et prolongements déjà faits qui relèvent de la technologie (par appli : en histoire-géo,
     « moulin » est Jean Moulin, pas le moulin à vent !). Les nouveaux porteront directement sorte: 'technologie'. */
  const APP = (location.pathname.match(/\/(histogeo|sciences|maths|textes|ortho|gram)\//) || [])[1] || '';
  /* v60 (30 déc. 2026, demande de Stéphane) : le choix des prolongements se fait APPLI PAR APPLI (aucun prolongement en
     orthographe, certains en histoire-géo…). Une clé par appli ; tant qu'une appli n'a pas encore de choix à elle, elle
     reprend l'ancien choix commun. Le super quiz lit ces mêmes clés. */
  const CLE = APP ? `mnemo-affichage-prolongements-${APP}` : 'mnemo-affichage-prolongements';
  const caches = () => { try { const v = localStorage.getItem(CLE); return JSON.parse(v == null ? (localStorage.getItem('mnemo-affichage-prolongements') || '[]') : v); } catch (e) { return []; } };
  const TECHNO = { sciences: ['moulin'], maths: ['ce-temps-ancien'] };
  const ev = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };

  /* la sorte d'une case : on retrouve l'entrée du parcours grâce aux boutons de la case */
  function sorteDe(caseEl) {
    const PARCOURS = ev('PARCOURS'), SAVANTS = ev('SAVANTS') || [];
    const b = caseEl.querySelector('[data-savant-voir], [data-partie-ex]');
    if (!b || !PARCOURS) return 'personnage';
    const p = b.dataset.savantVoir || b.dataset.partieEx, e = (PARCOURS[p] || [])[Number(b.dataset.k)];
    if (!e) return 'personnage';
    if (e.sorte) return e.sorte;
    if ((TECHNO[APP] || []).some((id) => id === e.savant || id === e.jeu)) return 'technologie';
    if (e.savant) { const s = SAVANTS.find((x) => x.id === e.savant) || {}; return s.sorte || (s.oeuvre ? 'oeuvre' : 'personnage'); }
    if (/loisir|sport|jeu/i.test(e.genre || '')) return 'loisir';
    if (/métier/i.test(e.titre || '') || /métier/i.test(e.genre || '')) return 'metier';
    if (/œuvre|oeuvre/i.test(e.genre || '')) return 'oeuvre';
    return 'personnage';
  }
  function marque() {
    document.querySelectorAll('.home-savant:not([data-sorte])').forEach((c) => {
      const s = sorteDe(c);
      c.dataset.sorte = s;
      c.classList.add(`sorte-${s}`);
      const t = c.querySelector('.sav-titre');
      /* v4 (demande de Stéphane) : plus de « Diaporama » dans la liste : chaque case dit ce qu'elle est.
         Personnage en noir, Œuvre d'art en rouge, Métier en vert, Technologie en violet, Loisir en orange. */
      const ETIQ = { personnage: '🎬 Personnage', oeuvre: '🖼️ Œuvre d\'art', metier: '🧰 Métier', technologie: '⚙️ Technologie', loisir: '⚽ Loisir', lecture: '📚 Lire et voir' };
      if (s === 'lecture') { const v = c.querySelector('.sav-voir'); if (v) v.textContent = '📖 Ouvrir la fiche'; }
      if (t && ETIQ[s]) {
        t.innerHTML = t.innerHTML.replace('🎬 Diaporama', ETIQ[s]);
        if (s !== 'personnage') t.innerHTML = t.innerHTML.replace('Prolongement', ETIQ[s].replace(/^\S+ /, ''));
      }
    });
    reglages();
    try { filtreCulture(); } catch (e) {}
    try { brancheDiapo(); } catch (e) {}
  }
  /* v4 (demande de Stéphane) : dans le diaporama d'une œuvre, un lien qui ouvre Mnemart directement sur le diaporama
     de l'artiste (et pas seulement l'accueil de Mnemart). Mnemart ouvre sa liste des diaporamas déjà filtrée sur l'artiste :
     un toucher sur ▶ lance le film (la voix du navigateur ne peut pas démarrer sans un geste de l'utilisateur).
     Le film d'ici se met en pause quand on suit le lien, pour que les deux voix ne parlent pas en même temps. */
  function lienMnemart(sav) {
    const zone = document.querySelector('#diapo-film .diapo-boutons');
    if (!zone) return;
    let a = document.getElementById('diapo-mnemart');
    if (!sav || !sav.mnemart) { if (a) a.classList.add('hidden'); return; }
    if (!a) {
      a = document.createElement('a'); a.id = 'diapo-mnemart'; a.className = 'diapo-btn diapo-mnemart'; a.target = '_blank'; a.rel = 'noopener';
      a.addEventListener('click', () => { try { const F = ev('diapoFilm'); if (F && F.actif && !F.pause && typeof ev('diapoPause') === 'function') ev('diapoPause')(); } catch (e) {} });
      zone.appendChild(a);
    }
    a.href = 'https://mnemart.fr/peinturesculpture/?diaporama=' + encodeURIComponent(sav.mnemart);
    a.textContent = `🎨 ${sav.artiste || 'L\'artiste'} dans Mnemart`;
    a.title = `Ouvrir Mnemart sur le diaporama consacré à ${sav.artiste || 'cet artiste'}`;
    a.classList.remove('hidden');
  }
  /* v5 (16 déc. 2026, demande de Stéphane) : LES ENCARTS BLEUS « LIRE ET VOIR ». La fiche : la problématique, les livres
     et les films (avec l'âge conseillé au collège), et pour les œuvres de référence (★) un résumé, une image et un bouton
     qui lance un petit diaporama raconté. Les titres sont en italique. La fiche reste ouverte sous le diaporama. */
  const echappe = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* la jaquette d'une œuvre du tableau : celle de l'œuvre de référence (★) si c'en est une, sinon jaquettes-oeuvres.js */
  const platT = (t) => String(t || '').replace(/\s*\([^)]*\)/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  function jaqDe(o, F) {
    const r = (F.refs || []).find((x) => platT(x.titre) === platT(o.titre) && x.img);
    if (r) return { img: r.img, leg: r.leg, resume: r.recit || r.resume };
    const J = window.MNEMO_OEUVRES_JAQ || {};
    const d = J[o.titre] || Object.entries(J).find(([t]) => platT(t) === platT(o.titre))?.[1];
    return d && d.img ? d : null;
  }
  function ouvreFiche(sav, lance) {
    const F = sav.fiche; let z = document.getElementById('mnemo-fiche');
    if (!z) { z = document.createElement('div'); z.id = 'mnemo-fiche'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); document.body.appendChild(z); }
    const niv = F.oeuvres.some((o) => o.niveau);
    z.innerHTML = `<div class="mf-carte"><div class="mf-tete"><span>📚 Lire et voir · ${echappe(F.niveau)}</span><button type="button" class="mf-x" aria-label="Fermer" title="Fermer">✕</button></div>
      <h2 class="mf-prob">${echappe(F.problematique)}</h2>
      <p class="mf-intro">Des livres et des films pour réfléchir à cette question. Les œuvres marquées ★ sont des incontournables : écoute leur présentation.</p>
      <div class="mf-refs">${F.refs.map((r, i) => (typeof window.MNEMO_JAQUETTE === 'function'
        /* v15 (22 déc. 2026, demande de Stéphane) : la jaquette du livre ou l'affiche du film, « édition Mneméducation »
           (image libre, titre, auteur, résumé), à la place d'une simple image : voir jaquettes.js */
        ? `<div class="mf-ref mf-jaq">${window.MNEMO_JAQUETTE({ type: r.type, titre: r.titre, auteur: r.auteur, annee: r.annee, img: r.img, leg: r.leg, resume: r.recit || r.resume })}<button type="button" class="mf-ecoute" data-i="${i}">▶ Écouter la présentation</button></div>`
        : `<div class="mf-ref"><img src="${echappe(r.img.replace('width=1280', 'width=500'))}" alt="" loading="lazy" /><div class="mf-ref-corps">
        <div class="mf-ref-titre">★ <em>${echappe(r.titre)}</em></div><div class="mf-ref-qui">${echappe(r.type)} · ${echappe(r.auteur)} · ${echappe(r.annee)}</div>
        <p>${echappe(r.resume)}</p><button type="button" class="mf-ecoute" data-i="${i}">▶ Écouter la présentation</button><div class="mf-leg">${echappe(r.leg)}</div></div></div>`)).join('')}</div>
      <table class="mf-liste"><thead><tr><th>Type</th><th>Titre</th><th>Auteur ou réalisateur</th><th>Année</th>${niv ? '<th>Âge</th>' : ''}</tr></thead><tbody>
      ${F.oeuvres.map((o, j) => `<tr${o.ref ? ' class="mf-etoile"' : ''}><td>${echappe(o.type)}${o.ref ? ' ★' : ''}</td><td>${jaqDe(o, F) ? `<button type="button" class="mf-vign" data-j="${j}" title="Voir la jaquette" aria-label="Voir la jaquette de ${echappe(o.titre)}" style="background-image:url('${echappe(jaqDe(o, F).img.replace('width=1280', 'width=120'))}')"></button>` : ''}<em>${echappe(o.titre)}</em></td><td>${echappe(o.auteur)}</td><td>${echappe(o.annee)}</td>${niv ? `<td>${echappe(({ 'J 3e': 'dès la 3e', 'J 4e': 'dès la 4e', '2e': 'lycée, bons lecteurs' })[o.niveau] || o.niveau)}</td>` : ''}</tr>`).join('')}
      </tbody></table></div>`;
    z.classList.remove('hidden');
    const ferme = () => z.classList.add('hidden');
    z.querySelector('.mf-x').addEventListener('click', ferme);
    z.addEventListener('click', (e) => { if (e.target === z) ferme(); });
    /* v16 (22 déc. 2026, demande de Stéphane, « choix 1 ») : la vignette du tableau ouvre la jaquette entière */
    z.querySelectorAll('.mf-vign').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const o = F.oeuvres[Number(b.dataset.j)], d = jaqDe(o, F); if (!d || typeof window.MNEMO_JAQUETTE !== 'function') return;
      let g = document.getElementById('mf-jaq-zoom');
      if (!g) { g = document.createElement('div'); g.id = 'mf-jaq-zoom'; document.body.appendChild(g); g.addEventListener('click', (ev2) => { if (ev2.target === g || ev2.target.closest('.mf-jz-x')) g.classList.add('hidden'); }); }
      g.innerHTML = `<div class="mf-jz-carte"><button type="button" class="mf-jz-x" aria-label="Fermer" title="Fermer">✕</button>${window.MNEMO_JAQUETTE({ type: o.type, titre: o.titre, auteur: o.auteur, annee: o.annee, img: d.img, leg: d.leg, resume: d.resume })}</div>`;
      g.classList.remove('hidden');
    }));
    z.querySelectorAll('.mf-ecoute').forEach((b) => b.addEventListener('click', () => {
      const r = F.refs[Number(b.dataset.i)];
      lance({ id: `lf-${sav.id}-${r.cle}`, nom: r.titre, dates: `${r.auteur}, ${r.annee}`, voix: r.voix || 'homme', domaine: 'Lire et voir',
        portrait: { src: r.img, leg: r.leg }, texte: r.recit, questions: [] }, { depuis: 'parcours' });
    }));
  }
  document.addEventListener('keydown', (e) => { const jz = document.getElementById('mf-jaq-zoom'); if (e.key === 'Escape' && jz && !jz.classList.contains('hidden')) { jz.classList.add('hidden'); e.stopImmediatePropagation(); return; } }, true);
  document.addEventListener('keydown', (e) => { const z = document.getElementById('mnemo-fiche'); const film = document.getElementById('diapo-film');
    if (e.key === 'Escape' && z && !z.classList.contains('hidden') && (!film || film.classList.contains('hidden'))) z.classList.add('hidden'); });
  /* v6 (16 déc. 2026) : ARRIVÉE DEPUIS LE MOTEUR DE RECHERCHE DU PORTAIL. L'adresse porte ?aller=ex:<exercice> ou
     ?aller=film:<diaporama>. On ouvre le bon niveau et la bonne partie, on fait clignoter la case, et un bandeau propose
     « ▶ Ouvrir ». Pourquoi un bouton plutôt qu'une ouverture automatique : la voix du navigateur ne démarre qu'après un
     geste de l'utilisateur, et l'enfant voit ainsi où se trouve l'exercice dans son parcours. */
  function allerDepuisLien() {
    let v = ''; try { v = new URLSearchParams(location.search).get('aller') || ''; } catch (e) { return; }
    if (!v) return;
    const i = v.indexOf(':'); const type = v.slice(0, i), id = v.slice(i + 1);
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
    let essais = 0;
    const tente = () => {
      const PARCOURS = ev('PARCOURS');
      if (!PARCOURS || !document.querySelector('[data-classe]')) { if ((essais += 1) < 40) setTimeout(tente, 150); return; }
      let partie = '', k = -1, e = null;
      for (const [p, L] of Object.entries(PARCOURS)) { const j = (L || []).findIndex((x) => (type === 'film' ? x.savant === id : x.jeu === id)); if (j >= 0) { partie = p; k = j; e = L[j]; break; } }
      if (!e) return;
      const cl = (e.classes || [])[0];
      const onglet = document.querySelector(`[data-classe="${cl}"]`); if (onglet && !onglet.classList.contains('on')) onglet.click();
      setTimeout(() => {
        const pb = document.querySelector(`[data-partie="${partie}"]`); if (pb) pb.click();
        setTimeout(() => {
          const sel = type === 'film' ? `[data-savant-voir="${partie}"][data-k="${k}"]` : `[data-partie-ex="${partie}"][data-k="${k}"]`;
          const b = document.querySelector(sel);
          const caseEl = b && (b.closest('.home-savant') || b);
          /* 29 déc. 2026 : avec la présentation par thèmes, la case est dans un pavé fermé : on l'ouvre d'abord */
          if (caseEl) { const det = caseEl.closest('details'); if (det && !det.open) det.open = true; }
          if (caseEl) { caseEl.scrollIntoView({ block: 'center', behavior: 'smooth' }); caseEl.classList.add('mnemo-cible'); setTimeout(() => caseEl.classList.remove('mnemo-cible'), 6000); }
          let z = document.getElementById('mnemo-aller');
          if (!z) { z = document.createElement('div'); z.id = 'mnemo-aller'; document.body.appendChild(z); }
          const SAV = ev('SAVANTS') || []; const sv = type === 'film' ? SAV.find((x) => x.id === id) : null;
          const titre = sv ? (sv.fiche ? sv.nom : sv.nom) : (e.titre || id);
          z.innerHTML = `<span>🔎 Ta recherche t'a mené ici : <strong>${echappe(titre)}</strong></span><button type="button" class="mnemo-aller-ok">▶ Ouvrir</button><button type="button" class="mnemo-aller-x" aria-label="Fermer">✕</button>`;
          z.querySelector('.mnemo-aller-x').addEventListener('click', () => z.remove());
          z.querySelector('.mnemo-aller-ok').addEventListener('click', () => {
            z.remove();
            const bb = document.querySelector(sel);
            if (bb) bb.click();
            else if (type === 'film' && sv) { const f = window.diapoLance; if (typeof f === 'function') f(sv, { depuis: 'parcours' }); }
          });
        }, 250);
      }, 150);
    };
    tente();
  }
  function brancheDiapo() {
    const f = ev('diapoLance');
    if (typeof f !== 'function' || f.mnemoAff) return;
    const g = function (sav, opts) {
      if (sav && sav.fiche) { ouvreFiche(sav, f); return; }   /* v5 : un encart « Lire et voir » ouvre sa fiche */
      const r = f.apply(this, arguments); try { lienMnemart(sav); } catch (e) {} return r;
    };
    g.mnemoAff = true;
    window.diapoLance = g;   /* une fonction déclarée au premier niveau d'un script est une propriété de window : l'appli appelle désormais g */
  }
  function applique() {
    const C = caches();
    SORTES.forEach((s) => document.body.classList.toggle(`cache-${s.id}`, C.includes(s.id)));
    try { filtreCulture(); } catch (e) {}
  }
  /* v3 : « Ton parcours » — les cases à cocher, sous la note des onglets de niveau, avec un message qui encourage le
     parcours complet ; seulement les sortes présentes dans l'appli */
  function presentesDansAppli() {
    const PARCOURS = ev('PARCOURS') || {}, SAVANTS = ev('SAVANTS') || [];
    const vues = new Set();
    Object.values(PARCOURS).forEach((L) => (L || []).forEach((e) => {
      if (e.savant) { const s = SAVANTS.find((x) => x.id === e.savant) || {}; vues.add(e.sorte || s.sorte || (s.oeuvre ? 'oeuvre' : ((TECHNO[APP] || []).includes(e.savant) ? 'technologie' : 'personnage'))); }
      else if (e.prolongement) vues.add(e.sorte || ((TECHNO[APP] || []).includes(e.jeu) ? 'technologie' : /loisir|sport|jeu/i.test(e.genre || '') ? 'loisir' : /métier/i.test(`${e.titre} ${e.genre || ''}`) ? 'metier' : 'personnage'));
    }));
    return SORTES.filter((s) => vues.has(s.id));
  }
  function etat(presentes) {
    const C = caches(), gardees = presentes.filter((s) => !C.includes(s.id));
    if (gardees.length === presentes.length) return '<span class="mnemo-aff-etat complet">🌟 Parcours complet : c\'est celui que nous te conseillons. Les quiz de culture porteront sur tout ce que tu découvres.</span>';
    if (!gardees.length) return '<span class="mnemo-aff-etat vide">Tu ne gardes que les exercices. C\'est un peu dommage : les personnages, les œuvres, les inventions rendent les leçons plus vivantes, et le quiz de culture disparaît. Tu peux tout remettre à tout moment.</span>';
    return `<span class="mnemo-aff-etat perso">Parcours personnalisé : les quiz de culture porteront seulement sur ${gardees.map((s) => s.nom.toLowerCase()).join(', ')}. Ajoute ce que tu as laissé de côté quand tu veux !</span>`;
  }
  function reglages() {
    const note = document.getElementById('home-classes-note');
    if (!note) return;
    const presentes = presentesDansAppli();
    let z = document.getElementById('mnemo-affichage');
    const sig = presentes.map((s) => s.id).join(',') + '|' + caches().join(',');
    if (z && z.dataset.sig === sig) return;
    if (!presentes.length) { if (z) z.remove(); return; }
    if (!z) { z = document.createElement('div'); z.id = 'mnemo-affichage'; note.insertAdjacentElement('afterend', z); }
    z.dataset.sig = sig;
    const C = caches();
    z.innerHTML = `<div class="mnemo-aff-tete"><strong>Ton parcours</strong> — Mneméducation te propose de relier ce que tu apprends à l'école à la culture : l'art, les grands personnages, la technologie, les métiers, les loisirs, les livres et les films. Choisis ce qui apparaît entre les exercices <em>de cette appli</em> (le super quiz suivra ce choix) :</div>
      <div class="mnemo-aff-cases">${presentes.map((s) => `<label class="mnemo-aff sorte-${s.id}"><input type="checkbox" data-sorte-aff="${s.id}"${C.includes(s.id) ? '' : ' checked'} /> ${s.icone} ${s.nom}</label>`).join('')}
      <button type="button" class="mnemo-aff-bouton" data-aff-tout="1">Tout afficher (conseillé)</button><button type="button" class="mnemo-aff-bouton discret" data-aff-tout="0">Seulement les exercices</button></div>
      ${etat(presentes)}`;
    const enregistre = (L) => { try { localStorage.setItem(CLE, JSON.stringify(L)); } catch (e) {} applique(); reglages(); };
    z.querySelectorAll('[data-sorte-aff]').forEach((i) => i.addEventListener('change', () => {
      const L = caches().filter((x) => x !== i.dataset.sorteAff);
      if (!i.checked) L.push(i.dataset.sorteAff);
      enregistre(L);
    }));
    z.querySelectorAll('[data-aff-tout]').forEach((b) => b.addEventListener('click', () => enregistre(b.dataset.affTout === '1' ? [] : SORTES.map((s) => s.id))));
  }
  /* v3 : le quiz de culture ne garde que les questions des sortes affichées. On retrouve la sorte de chaque question
     d'après le film (ou le prolongement) d'où elle vient ; le tableau du quiz est filtré sur place. */
  const ORIG = {};
  function filtreCulture() {
    const QUIZ = ev('QUIZ'), PARCOURS = ev('PARCOURS'), SAVANTS = ev('SAVANTS') || [];
    if (!QUIZ || !PARCOURS) return;
    const plat = (t) => String(t || '').replace(/<[^>]+>/g, '').toLowerCase().trim();
    const origine = [];
    SAVANTS.forEach((s) => (s.questions || []).forEach((x) => origine.push([plat(x.q), s.sorte || (s.oeuvre ? 'oeuvre' : ((TECHNO[APP] || []).includes(s.id) ? 'technologie' : 'personnage'))])));
    Object.values(PARCOURS).forEach((L) => (L || []).forEach((e) => {
      if (!e.prolongement || !e.quizCulture || !QUIZ[e.quizCulture]) return;
      const so = e.sorte || ((TECHNO[APP] || []).includes(e.jeu) ? 'technologie' : /loisir|sport|jeu/i.test(e.genre || '') ? 'loisir' : /métier/i.test(`${e.titre} ${e.genre || ''}`) ? 'metier' : 'personnage');
      (ORIG[e.quizCulture] || QUIZ[e.quizCulture]).forEach((x) => origine.push([plat(x.q), so]));
    }));
    const sorteQ = (x) => { const t = plat(x.q); const o = origine.find(([q]) => q && t.includes(q)); return o ? o[1] : null; };
    const C = caches();
    Object.values(PARCOURS).forEach((L) => (L || []).forEach((e) => {
      if (!e.culture || !e.quiz || !QUIZ[e.quiz]) return;
      if (!ORIG[e.quiz]) { ORIG[e.quiz] = QUIZ[e.quiz].slice(); e.__n0 = e.n; }
      const garde = ORIG[e.quiz].filter((x) => { const so = sorteQ(x); return !so || !C.includes(so); });
      QUIZ[e.quiz].length = 0; garde.forEach((x) => QUIZ[e.quiz].push(x));
      e.n = Math.min(e.__n0 || 12, garde.length);
      e.__vide = !garde.length;
    }));
    document.querySelectorAll('[data-partie-ex][data-k]').forEach((b) => {
      const e = (PARCOURS[b.dataset.partieEx] || [])[Number(b.dataset.k)];
      if (e && e.culture) b.classList.toggle('mnemo-culture-vide', !!e.__vide);
    });
  }
  function style() {
    const st = document.createElement('style');
    st.textContent = `
.home-savant.sorte-oeuvre { background:#7d1c24 !important; border-color:#c4505a !important; }
.home-savant.sorte-metier { background:#1b5c37 !important; border-color:#4fb57a !important; }
.home-savant.sorte-technologie { background:#4e2a80 !important; border-color:#a77be6 !important; }
.home-savant.sorte-loisir { background:#d4701c !important; border-color:#ffb060 !important; }
body.cache-personnage .home-savant.sorte-personnage, body.cache-oeuvre .home-savant.sorte-oeuvre,
body.cache-metier .home-savant.sorte-metier, body.cache-technologie .home-savant.sorte-technologie, body.cache-loisir .home-savant.sorte-loisir { display:none !important; }
#mnemo-affichage { display:flex; gap:8px; margin:8px 0 4px; font-family:Arial,sans-serif; font-size:.88rem; }
.mnemo-aff-titre { font-weight:bold; margin-right:2px; }
.mnemo-aff { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:16px; color:#fff; cursor:pointer; background:#17181b; border:1px solid #3a3326; user-select:none; }
.mnemo-aff.sorte-oeuvre { background:#7d1c24; border-color:#c4505a; }
.mnemo-aff.sorte-metier { background:#1b5c37; border-color:#4fb57a; }
.mnemo-aff.sorte-technologie { background:#4e2a80; border-color:#a77be6; }
.mnemo-aff.sorte-loisir { background:#d4701c; border-color:#ffb060; }
.mnemo-aff input { margin:0; }
#mnemo-affichage { flex-direction:column; align-items:stretch; padding:10px 12px; border:1px solid rgba(0,0,0,.15); border-radius:8px; background:rgba(255,255,255,.6); }
.mnemo-aff-tete { line-height:1.35; }
.mnemo-aff-cases { display:flex; flex-wrap:wrap; gap:8px 10px; align-items:center; }
.mnemo-aff-bouton { font:inherit; font-size:.82rem; padding:4px 10px; border-radius:16px; border:1px solid #7a5a2e; background:#f3e3c3; cursor:pointer; }
.mnemo-aff-bouton.discret { background:transparent; border-color:#aaa; color:#555; }
.mnemo-aff-etat { display:block; font-size:.85rem; line-height:1.35; }
.mnemo-aff-etat.complet { color:#1d6b3a; } .mnemo-aff-etat.vide { color:#9a3a1a; } .mnemo-aff-etat.perso { color:#5a4a2a; }
.mnemo-culture-vide { display:none !important; }
#diapo-film .diapo-boutons { flex-wrap:wrap; }
#diapo-mnemart { text-decoration:none; display:inline-flex; align-items:center; }
#diapo-mnemart.hidden { display:none !important; }
.home-savant.sorte-lecture { background:#1f4e8c !important; border-color:#6fa8e8 !important; }
body.cache-lecture .home-savant.sorte-lecture { display:none !important; }
.mnemo-aff.sorte-lecture { background:#1f4e8c; border-color:#6fa8e8; }
#mnemo-fiche { position:fixed; inset:0; z-index:410; background:rgba(10,20,40,.6); display:flex; align-items:flex-start; justify-content:center; padding:40px 12px 12px; overflow:auto; font-family:Arial,sans-serif; }
#mnemo-fiche.hidden { display:none !important; }
.mf-carte { background:#f5f8fd; color:#1d2633; width:min(920px,100%); border-radius:10px; border:2px solid #1f4e8c; box-shadow:0 10px 40px rgba(0,0,0,.4); overflow:hidden; }
.mf-tete { display:flex; justify-content:space-between; align-items:center; background:#1f4e8c; color:#fff; padding:10px 14px; font-weight:bold; }
.mf-x { background:transparent; color:#fff; border:1px solid rgba(255,255,255,.5); border-radius:50%; width:32px; height:32px; cursor:pointer; font-size:1rem; }
.mf-prob { font-family:Georgia,serif; font-size:1.45rem; line-height:1.25; margin:16px 18px 6px; color:#1f4e8c; }
.mf-intro { margin:0 18px 12px; font-size:.95rem; color:#38475a; }
.mf-refs { display:flex; flex-direction:column; gap:12px; margin:0 18px 14px; }
.mf-ref.mf-jaq { flex-direction:column; align-items:center; background:#f4f1ea; border-left-width:1px; }
.mf-ref.mf-jaq .mf-ecoute { margin:4px auto 6px; }
.mf-ref { display:flex; gap:14px; background:#fff; border:1px solid #c9d8ee; border-left:5px solid #1f4e8c; border-radius:8px; padding:10px; }
.mf-ref img { width:190px; height:140px; object-fit:cover; border-radius:6px; flex:0 0 auto; background:#dde6f3; }
.mf-ref-titre { font-family:Georgia,serif; font-size:1.15rem; color:#1f4e8c; }
.mf-ref-qui { font-size:.85rem; color:#5a6a80; margin:2px 0 6px; }
.mf-ref p { margin:0 0 8px; line-height:1.4; }
.mf-ecoute { font:bold .9rem Arial,sans-serif; background:#1f4e8c; color:#fff; border:0; border-radius:16px; padding:7px 14px; cursor:pointer; }
.mf-leg { font-size:.75rem; color:#7a8698; font-style:italic; margin-top:6px; }
.mf-liste { width:calc(100% - 36px); margin:0 18px 18px; border-collapse:collapse; font-size:.9rem; background:#fff; }
.mf-liste th { background:#dbe7f7; color:#1f4e8c; text-align:left; padding:6px 8px; }
.mf-liste td { border-top:1px solid #e2e9f3; padding:5px 8px; vertical-align:top; }
#mnemo-aller { position:fixed; left:50%; top:12px; transform:translateX(-50%); z-index:405; display:flex; gap:10px; align-items:center; background:#24313f; color:#fff; padding:10px 14px; border-radius:24px; box-shadow:0 8px 24px rgba(0,0,0,.35); font:.95rem Arial,sans-serif; max-width:calc(100% - 24px); }
.mnemo-aller-ok { font:bold .95rem Arial,sans-serif; background:#e8b04a; color:#24313f; border:0; border-radius:16px; padding:7px 14px; cursor:pointer; white-space:nowrap; }
.mnemo-aller-x { background:transparent; color:#fff; border:1px solid rgba(255,255,255,.5); border-radius:50%; width:28px; height:28px; cursor:pointer; flex:0 0 auto; }
.mnemo-cible { animation:mnemoCible 1s ease-in-out 5; box-shadow:0 0 0 4px #e8b04a !important; }
@keyframes mnemoCible { 50% { box-shadow:0 0 0 9px rgba(232,176,74,.35) !important; } }
.mf-liste tr.mf-etoile td { background:#eef4fc; font-weight:bold; }
.mf-vign { width:34px; height:46px; float:left; margin:0 8px 2px 0; border:1px solid #b9c7da; border-radius:3px; background:#e8eef7 center/cover no-repeat; cursor:zoom-in; padding:0; box-shadow:0 1px 3px rgba(0,0,0,.25); }
.mf-vign:hover { outline:2px solid #1f4e8c; }
#mf-jaq-zoom { position:fixed; inset:0; z-index:10050; background:rgba(10,20,30,.78); display:flex; align-items:center; justify-content:center; padding:16px; overflow:auto; }
#mf-jaq-zoom.hidden { display:none; }
#mf-jaq-zoom .mf-jz-carte { position:relative; width:min(680px, 100%); max-height:100%; overflow:auto; background:#22362b; border-radius:10px; padding:28px 14px 14px; }
#mf-jaq-zoom .mj-bloc p.mj-avis { color:rgba(244,241,230,.72); }
#mf-jaq-zoom .mf-jz-x { position:absolute; top:6px; right:8px; background:none; border:none; color:#f4ecd8; font-size:1.3rem; cursor:pointer; }
@media (max-width:640px) { .mf-ref { flex-direction:column; } .mf-ref img { width:100%; height:170px; } .mf-liste th:nth-child(1), .mf-liste td:nth-child(1) { display:none; } .mf-prob { font-size:1.2rem; } }`;
    document.head.appendChild(st);
  }
  function demarre() {
    style(); applique(); marque(); brancheDiapo(); allerDepuisLien();
    let t = 0;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(marque, 30); }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarre); else demarre();
  /* v8 (17 déc. 2026, retour de Stéphane) : à la fin du quiz d'un diaporama, l'écran proposait « Revois le diaporama…
     pour trouver les réponses qui t'ont échappé » même après un sans-faute. Dans ce cas, on félicite à la place. */
  function sansFaute() {
    try {
      const box = document.querySelector('.results-savant'); if (!box || box.dataset.sansFaute) return;
      const p = box.querySelector('p'); if (!p || !/t'ont échappé/.test(p.textContent)) return;
      const g = typeof game !== 'undefined' ? game : null;
      if (!g || !g.questions || !g.questions.length || g.score < g.questions.length) return;
      box.dataset.sansFaute = '1';
      const nom = p.querySelector('strong'); 
      p.innerHTML = `Bravo, aucune réponse ne t'a échappé ! Tu peux revoir le diaporama${nom ? ` de <strong>${nom.innerHTML}</strong>` : ''} quand tu veux.`;
    } catch (e) {}
  }
  new MutationObserver(sansFaute).observe(document.documentElement, { childList: true, subtree: true });
  /* v8 (17 déc. 2026, demande de Stéphane) : à la fin de chaque partie, un bouton mène à la case suivante du parcours
     (exercice, diaporama, bilan, quiz), dans l'ordre où elles sont rangées sur l'accueil : plus besoin de repasser par l'accueil. */
  /* la case qui suit, sur l'accueil, celle d'un exercice (jeu) ou d'un diaporama (savant) de la partie donnée */
  function caseApres(partie, jeu, savant) {
    const P = ev('PARCOURS'); if (!P || !partie || !P[partie]) return null;
    const k = P[partie].findIndex((x) => (savant ? x.savant === savant : !x.savant && x.jeu && x.jeu === jeu));
    if (k < 0) return null;
    const liste = document.querySelector(`[data-liste="${partie}"]`); if (!liste) return null;
    const cases = [...liste.querySelectorAll('[data-partie-ex]:not([disabled]), .home-savant')].filter((c) => !(c.matches('[data-partie-ex]') && c.closest('.home-savant')));
    const ici = cases.findIndex((c) => (savant ? !!c.querySelector(`[data-savant-voir="${partie}"][data-k="${k}"]`) : c.matches(`[data-partie-ex="${partie}"][data-k="${k}"]`)));
    return ici < 0 ? null : { suivante: cases[ici + 1] || null };
  }
  function caseCourante() {
    const cg = ev('currentGame'), ec = ev('exerciceChoisi');
    const ok = (x) => x && x.partie && (x.jeu || x.savant);
    const g = ok(ec) ? ec : ok(cg) ? cg : null; if (!g) return null;   /* MNEMOGRAM garde l'exercice choisi dans « exerciceChoisi » */
    return caseApres(g.partie, g.jeu, g.savant);
  }
  function titreCase(n) {
    if (n.classList.contains('home-savant')) return (n.querySelector('.sav-titre')?.textContent || 'Diaporama').replace(/\s+/g, ' ').trim();
    const lab = n.querySelector('.label') || n, st = lab.querySelector('strong'), tout = lab.textContent.replace(/\s+/g, ' ').trim();
    if (!st) return tout; const a = st.textContent.trim(), reste = tout.slice(tout.indexOf(a) + a.length).trim(); return reste ? `${a} : ${reste}` : a;
  }
  function fabriqueSuivant(n, avant) {
    const film = n.classList.contains('home-savant'), titre = titreCase(n);
    const b = document.createElement('button'); b.type = 'button'; b.id = 'mnemo-suivant'; b.className = 'primary-button mnemo-suivant';
    b.innerHTML = `Suivant : ${echappe(titre.length > 60 ? titre.slice(0, 58) + '…' : titre)} →`;
    b.addEventListener('click', () => { avant?.(); const v = film ? n.querySelector('.sav-voir') : n; if (v) v.click(); });
    b.mnemoCase = n;
    return b;
  }
  /* v11 (18 déc. 2026, retour de Stéphane) : quand le bouton « Suivant » mène à un diaporama et qu'on a regardé ce film
     (depuis ce bouton ou depuis « Voir le diaporama »), on revient sur le même écran de résultats : le bouton menait
     encore au film qu'on vient de voir, et on croyait ne plus pouvoir avancer. À la fermeture du film, le bouton
     passe donc à la case qui suit le diaporama sur l'accueil. */
  function apresFilm() {
    try {
      const film = document.getElementById('diapo-film'); if (!film || !film.classList.contains('hidden')) return;
      const b = document.getElementById('mnemo-suivant'), n = b && b.mnemoCase;
      if (!n || !n.classList.contains('home-savant')) return;
      const liste = n.closest('[data-liste]'); if (!liste) return;
      const cases = [...liste.querySelectorAll('[data-partie-ex]:not([disabled]), .home-savant')].filter((c) => !(c.matches('[data-partie-ex]') && c.closest('.home-savant')));
      const ici = cases.indexOf(n), suite = ici < 0 ? null : cases[ici + 1];
      if (!suite) { b.remove(); return; }
      const nb = fabriqueSuivant(suite); nb.className = b.className; b.replaceWith(nb);
    } catch (e) {}
  }
  let filmVu = null;
  new MutationObserver(() => {
    const film = document.getElementById('diapo-film'); if (!film) return;
    if (film !== filmVu) { filmVu = film; new MutationObserver(apresFilm).observe(film, { attributes: true, attributeFilter: ['class'] }); }
  }).observe(document.body || document.documentElement, { childList: true, subtree: true });
  function boutonSuivant() {
    try {
      const zone = document.querySelector('#results-panel .results-buttons'); if (!zone) return;
      document.getElementById('mnemo-suivant')?.remove();
      const c = caseCourante(); if (!c || !c.suivante) return;
      zone.appendChild(fabriqueSuivant(c.suivante));
    } catch (e) {}
  }
  /* MNEMOGRAM : les questions d'un diaporama se posent dans une fenêtre à part ; son écran de fin reçoit aussi le bouton */
  function suivantDiapoQuiz() {
    try {
      const fin = document.querySelector('#diapo-quiz:not(.hidden) .diapo-fin'); if (!fin || fin.querySelector('#mnemo-suivant')) return;
      const dq = ev('diapoQ'), P = ev('PARCOURS'); if (!dq || !dq.sav || !P) return;
      const partie = Object.keys(P).find((p) => (P[p] || []).some((x) => x.savant === dq.sav.id)); if (!partie) return;
      const c = caseApres(partie, null, dq.sav.id); if (!c || !c.suivante) return;
      const b = fabriqueSuivant(c.suivante, () => document.getElementById('diapo-quiz')?.classList.add('hidden'));
      b.className = 'diapo-fin-b mnemo-suivant'; fin.appendChild(b);
    } catch (e) {}
  }
  new MutationObserver(suivantDiapoQuiz).observe(document.documentElement, { childList: true, subtree: true });
  function brancheSuivant() {
    const f = ev('showResults'); if (typeof f !== 'function' || f.mnemoSuivant) return;
    const g = function () { const r = f.apply(this, arguments); boutonSuivant(); return r; };
    g.mnemoSuivant = true;
    try { window.showResults = g; (0, eval)('showResults = window.showResults'); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancheSuivant); else brancheSuivant();
  window.MNEMO_AFFICHAGE = { version: 'v17', sorteDe };
})();

/* ============================================================
   v9 (17 déc. 2026, demande de Stéphane) : PLUS D'INVERSION DU SUJET DANS LES QUESTIONS.
   La voix de synthèse lit mal « attirent-elles », « a-t-il », « peut-on »… et cette tournure vieillit :
   « Pourquoi les villes attirent-elles … ? » devient « Pourquoi est-ce que les villes attirent … ? ».
   La transformation se fait au moment où la question est fabriquée : rien à réécrire dans les fichiers,
   et une question ajoutée plus tard dans l'atelier est corrigée elle aussi.
   On ne touche jamais : ce qui est entre guillemets « … » ; les exercices de MNEMOGRAM (la phrase interrogative
   inversée y est la matière même de l'exercice) ; les exercices de MNEMORTHO (phrases à compléter), seulement ses quiz ;
   dans MNEMOTEXTES, seulement la question qui suit l'extrait, jamais l'extrait lui-même.
   ============================================================ */
(function () {
  const ATELIER_MODE = /[?&]atelier=1/.test(location.search);   /* v12 : dans l'atelier, la fonction sert aussi (retrouver une question reformulée) */
  const app = (location.pathname.match(/\/(gram|ortho|maths|sciences|histogeo|textes)\//) || [])[1];
  if (!app || app === 'gram') return;
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* sansInversion : remplace, dans les questions, l'inversion du pronom sujet (« Pourquoi les villes attirent-elles … ? »)
     par la tournure « est-ce que » (« Pourquoi est-ce que les villes attirent … ? »), mieux lue par la voix de synthèse.
     Ne touche jamais ce qui est entre guillemets « … » (phrases citées ou à étudier). */
  /* 28 déc. 2026 (Stéphane) : « est-ce que » est parfois lourd. Avec être et avoir, l'inversion se lit bien :
     « Est-il… ? », « A-t-elle… ? », « Pourquoi a-t-on… ? ». On la garde, et on la rétablit là où une question
     avait été écrite « est-ce qu'il est / est-ce qu'elle a / est-ce qu'on a ». */
  /* 29 déc. 2026 : Stéphane a vérifié dans l'atelier phonétique que la voix lit bien ces inversions ; elles restent,
     et une question écrite « est-ce qu'il fait / est-ce qu'on peut… » reprend l'inversion (« fait-il », « peut-on »). */
  const INV_OK = {
    il: ['est', 'a', 'appelle', 'arrive', 'compte', 'devient', 'dure', 'fait', 'faut', 'met', 'parle', 'passe', 'peut', 'prend', 'reçoit', 'rend', 'sert', 'va', 'vient'],
    elle: ['est', 'a', 'arrive', 'compte', 'devient', 'dure', 'fait', 'met', 'parle', 'passe', 'peut', 'prend', 'reçoit', 'rend', 'sert', 'va'],
    on: ['est', 'a', 'appelle', 'connaît', 'dit', 'doit', 'peut', 'sait', 'trouve'],
    ils: ['sont', 'ont'],
    elles: ['sont', 'ont'],
  };
  /* 29 déc. 2026 (Stéphane) : LA LOI DE LA LIAISON. La voix lit bien toutes les inversions dès qu'on colle le son de liaison
     au pronom (« dit-il » dit « di-tile », « prend-il » « pren-tile », « viennent-ils » « vienne-tiles », « résume-t-on »
     « résume-ton ») : c'est fait plus bas, pour la voix seulement. Plus besoin de liste verbe par verbe : toute inversion
     reste, et « est-ce qu'il / qu'elle / qu'on / qu'ils / qu'elles » + verbe conjugué reprend l'inversion. INV_OK reste
     comme mémoire des verbes vérifiés un à un dans l'atelier phonétique. */
  const PAS_VERBE = new Set(['ne', "n'", 'pas', 'plus', 'aussi', 'toujours', 'jamais', 'déjà', 'encore', 'bien', 'vraiment', 'souvent', 'alors', 'donc', 'enfin', 'ensuite', 'parfois', 'seulement', 'peut-être', 'également', 'tout', 'tous', 'très', 'que', 'qui', 'quand', 'comme', 'si', 'et', 'ou', 'mais']);
  const GARDE = (verbe0, pron, verbe = String(verbe0).replace(/^.*['’]/, '').toLowerCase()) => {
    if (INV_OK[pron] && INV_OK[pron].includes(verbe)) return true;
    if (PAS_VERBE.has(verbe) || verbe.length < 2) return false;
    if (/^(il|elle|on)$/.test(pron)) return /(?:[aeët]|[^aeiouy]d|c)$/.test(verbe);
    if (/^(ils|elles)$/.test(pron)) return /nt$/.test(verbe);
    return true;   /* je, tu, nous, vous : l'inversion simple, sans « t », se lit bien (« Que fais-tu ? ») */
  };
  const inverse = (v, p) => `${v}-${/[ae]$/.test(v) ? 't-' : ''}${p}`;
  const CL = "(?:(?:l'|le |la |les |lui |leur |y |en |s'|se )?)";
  const reEstce = new RegExp(`(^|[\\s>(])(Qu'est-ce qu'|qu'est-ce qu'|Est-ce qu'|est-ce qu')(il|elle|on|ils|elles) (${CL})([\\p{L}]+)(?![\\p{L}'’-])`, 'gu');
  const avecInversion = (t) => String(t).replace(reEstce, (m, b, ec, p, cl, v, pos, tout) => {
    if (!GARDE(v, p)) return m;
    const av = tout.slice(0, pos); if ((av.split('«').length - 1) > (av.split('»').length - 1)) return m;   /* phrase citée : on n'y touche pas */
    const inv = `${cl}${inverse(v, p)}`;
    const voy = /^[aeiouyàâéèêîïôû]/i.test(inv);
    if (/^Qu'/.test(ec)) return `${b}${voy ? "Qu'" : 'Que '}${inv}`;
    if (/^qu'/.test(ec)) return `${b}${voy ? "qu'" : 'que '}${inv}`;
    if (/^E/.test(ec)) return `${b}${inv.charAt(0).toUpperCase()}${inv.slice(1)}`;
    return `${b}${inv}`;
  });
  /* 30 déc. 2026 (Stéphane : « supprime un maximum de est-ce que ; la loi de la liaison résout ces problèmes ») :
     L'INVERSION AVEC UN NOM SUJET. « Quand est-ce qu'Hitler devient chancelier ? » s'affiche « Quand Hitler devient-il
     chancelier ? », « Pourquoi est-ce que les villes attirent… » devient « Pourquoi les villes attirent-elles… ». Le pronom
     (il, elle, ils, elles) vient du déterminant, ou du genre du nom (relevé dans les textes des applis), ou du prénom.
     Au moindre doute (sujet trop long, avec une virgule, une relative, un genre inconnu), la question reste telle quelle.
     « Qu'est-ce que… » et « Qui est-ce qui… » ne changent pas. Seul l'affichage change : la question, son numéro et
     l'atelier restent les mêmes. */
  const inverseNoms = (function () {
    const VERBES = ["'est", "-t", "a", "a-t", "abandonne", "abat", "aboi", "aboie", "aboient", "abolit", "abordèrent", "aboyait", "abrite", "abritent", "absorbent", "abîmait", "abîme", "abîment", "acceptait", "accepte", "acceptent", "accompagne", "accompagnent", "accomplit", "accorde", "accordent", "accorderait", "accrochait", "accroche", "accueille", "accumule", "accusait", "accuse", "accélère", "acheta", "achète", "achètent", "acide", "acquiert", "adapte", "adaptent", "additionne", "admet", "admire", "adoptaient", "adopte", "adorait", "adore", "adoucit", "adresse", "affaiblit", "affiche", "affirma", "affirmait", "affirme", "affronte", "affrontent", "aggravent", "agissait", "agissent", "agit", "agitent", "agrandit", "agrippe", "ai", "aide", "aident", "aient", "aimait", "aime", "aiment", "ait", "ajouta", "ajoute", "ajoutent", "ajuste", "aligne", "alla", "allaient", "allait", "allaite", "allaitent", "allie", "allonge", "alluma", "allumaient", "allume", "amasse", "amenait", "amuse", "amènent", "améliore", "annonce", "annoncent", "annonça", "aperçoit", "aperçut", "aplatit", "apparaissent", "apparaît", "appartenait", "appartiennent", "appartient", "apparut", "appela", "appelaient", "appelait", "appelle", "appelle-t", "appellent", "appellera", "applaudissent", "applique", "apportaient", "apportait", "apporte", "apportent", "apporterait", "apprenait", "apprend", "apprendra", "apprenne", "apprennent", "apprit", "approcha", "approche", "approchent", "approfondit", "apprête", "appuie", "appâte", "arriva", "arrivaient", "arrivait", "arrive", "arrive-t", "arrivent", "arrivera", "arriveraient", "arriverait", "arrivèrent", "arrondit", "arrosait", "arrose", "arrosent", "arrêta", "arrêtaient", "arrêtait", "arrête", "arrêtent", "aspiration", "assemble", "assemblent", "asseyait", "assigne", "assimile", "assistait", "assit", "assiège", "associe", "assoie", "assombrit", "asséchait", "attache", "attachent", "attaque", "attaquèrent", "atteint", "attend", "attendaient", "attendait", "attendit", "attendra", "attendrait", "attira", "attire", "attirent", "attrape", "attribue", "atténue", "au", "augmentaient", "augmente", "augmentent", "aura", "auraient", "aurait", "ausculte", "aussi", "autant", "autorise", "av", "avaient", "avait", "avale", "avance", "avancent", "avançaient", "avançait", "avec", "avenir", "aventurent", "avez", "avoue", "aèrent", "baigne", "baignent", "baisse", "balance", "barre", "bascule", "base", "bat", "battait", "beau", "beaucoup", "berce", "bercent", "besoin", "bientôt", "blessent", "bloque", "blottit", "boit", "boite", "bon", "bondit", "botta", "bouge", "bougeait", "bougent", "bouleverse", "bout", "branchait", "branche", "brandit", "brasse", "brillait", "brille", "brille-t", "brillent", "brise", "broient", "brosse", "broutent", "brûlaient", "brûlait", "brûle", "brûlent", "brûlerait", "butine", "buvait", "bâtirent", "bâtissait", "bâtit", "bêchait", "cachait", "cache", "caché", "calculait", "calcule", "capte", "caractérise", "caresse", "carte", "cassaient", "casse", "cassent", "causa", "ce", "cesse", "change", "changeaient", "changent", "changerait", "chanta", "chantaient", "chantait", "chante", "chante-t", "chantent", "chanterait", "chantons", "chantèrent", "chassaient", "chasse", "chassent", "chaud", "chauffe", "chauffent", "chausse", "cher", "cherchaient", "cherchait", "cherche", "cherche-t", "cherchent", "choisit", "chronomètre", "chuchota", "cirait", "circulait", "circule", "circulent", "cite", "classe", "clignote", "clique", "coasse", "coassent", "colle", "collectionnait", "colorait", "colore", "combat", "combattent", "combine", "combinent", "commandait", "commande", "commence", "commence-t", "commencent", "commençait", "commit", "communique", "comparait", "compare", "comparent", "comparer", "compensent", "complète", "comporte", "comportent", "comprenaient", "comprend", "comprendra", "comprendront", "comprenne", "comprennent", "comprime", "comprit", "comprît", "comptait", "compte", "comptent", "concentre", "concentrent", "concerne", "conclut", "concède", "condamne", "conduisait", "conduisent", "conduit", "confia", "confie", "confirment", "confronte", "congèle", "conjugue", "conjuguent", "conjugué", "connaissait", "connaisse", "connaissent", "connaît", "connaîtra", "connaîtrait", "connecte", "connut", "conquièrent", "conseille", "conserve", "conservent", "considère", "consiste", "consolide", "consomme", "consomme-t", "consomment", "constate", "construira", "construisaient", "construisent", "construit", "consultait", "consulte", "consultent", "contemple", "contentent", "contiennent", "contient", "continuaient", "continuait", "continue", "contourne", "contracte", "contribue", "contrôle", "convertit", "convient", "conçoit", "copiait", "copie", "correspond", "correspondent", "corrige", "corrigeait", "corrigent", "corruption", "couchait", "couchent", "coule", "coulent", "coupait", "coupe", "coupent", "couraient", "courait", "courent", "courra", "court", "courut", "couve", "couvre", "couvrent", "coûtaient", "coûte", "coûte-t", "coûtent", "coûterait", "cracha", "crachaient", "crache", "crachent", "craignait", "craint", "craquait", "craque", "creusait", "creuse", "creva", "cria", "cria-t", "criait", "crie", "crie-t", "crient", "critiquent", "croient", "croirait", "croiront", "croise", "croisent", "croit", "croyaient", "croyait", "crut", "crève", "crée", "créent", "cueille", "cuit", "culmine", "cultivaient", "cultive", "cultivent", "cède", "célèbre", "d'électrons", "dangereux", "dans", "dansait", "danse", "date", "de", "demain", "demanda", "demanda-t", "demandait", "demande", "demande-t", "demandent", "demandera", "demeura", "demeurait", "descend", "descendent", "dessinait", "dessine", "dessinent", "devaient", "devait", "devenaient", "devenait", "devenu", "deviendra", "deviendrait", "devienne", "deviennent", "devient", "devine", "deviner", "devint", "devra", "devrait", "diffuse", "diffusent", "diffèrent", "dilate", "dilue", "diminue", "dira-t", "dirait", "dire", "dirige", "dirigeait", "disaient", "disait", "discutaient", "discutait", "discute", "discutent", "dise", "disent", "disparaissaient", "disparaissait", "disparaissent", "disparaît", "disparaîtraient", "disparurent", "disperse", "dispose", "disputent", "dissolvent", "dissout", "distinguait", "distingue", "distribue", "distribuent", "dit", "divise", "doit", "doivent", "domestiquent", "domine", "dominent", "dompte", "donn", "donna", "donnait", "donne", "donne-t", "donnent", "donnerait", "dorm", "dormaient", "dormait", "dorment", "dormirait", "dort", "double", "doute", "doutent", "dresse", "dressent", "du", "durait", "durcit", "dure", "dure-t", "durent", "dut", "débarque", "déborde", "débordent", "débouche", "débranche", "déchire", "déchirent", "décida", "décide", "décident", "déclare", "déclenche", "déclenchent", "décompose", "décomposent", "découpe", "découpent", "découragea", "découvrait", "découvre", "découvre-t", "découvrent", "découvrir", "découvrit", "décrit", "décrivait", "décrivent", "déduit", "défend", "défendait", "défendent", "défendrait", "défile", "défilent", "défilera", "définit", "déforme", "dégage", "déguise", "dégâts", "déjeunait", "déjeune", "déjeunent", "délimite", "délire", "délivre", "délivrent", "démarre", "démolissent", "démolit", "démonte", "déménage", "dénonce", "dénonce-t", "dépasse", "dépassent", "dépend", "dépendent", "dépensait", "dépense", "déplace", "déplacent", "déplaçait", "déplie", "dépose", "déposés", "dépérit", "dépêchaient", "dépêche", "dérivent", "déroulait", "déroule", "désignait", "désigne", "désignent", "désignerait", "détecte", "détermine", "détruit", "développe", "développent", "dévisse", "dévora", "dévorait", "dévore", "dévorent", "efface", "effacent", "effacera", "effectue", "effrai", "effraie", "effraient", "elle", "emboîtent", "embrasse", "emmène", "emmèneraient", "empile", "emploie", "emploient", "empoisonnent", "emporte", "emportent", "emportera", "emprunte", "empêchait", "empêche", "empêchent", "en", "encadre", "enchaîne", "enchaînent", "encore", "encourage", "encrasse", "endormit", "endort", "enferme", "enfile", "enfla", "enfle", "enfonce", "enfoncèrent", "enfreint", "enfuit", "engrènent", "enlève", "enregistre", "enregistrent", "enrichisse", "enrichissent", "enrichit", "enseignait", "enseigne", "entend", "entendait", "entende", "entendent", "entendit", "entendrait", "enterre", "entoure", "entourent", "entra", "entraîne", "entraînent", "entrent", "entrer", "entretient", "envahit", "environ", "envoie", "envoient", "envola", "envolait", "envole", "erra", "erre", "es-t", "esclaffa", "espère", "espérant", "essaie", "essuie", "est", "est-ce", "et", "eut", "exagère", "exclama", "exerce", "exige", "existait", "existe", "existent", "existera", "expire", "explique", "explique-t", "expliquent", "exploitent", "explore", "explorent", "expose", "exprime", "extrait", "exécute", "eût", "f", "fabriquaient", "fabriquait", "fabrique", "fabriquent", "fai", "faire", "fais", "faisaient", "faisait", "fait", "fallait", "fallut", "fane", "fass", "fasse", "fassent", "fatiguent", "faudra", "faudra-t", "faudrait", "faut", "favorise", "favorisent", "fera", "feraient", "ferait", "ferma", "fermaient", "fermait", "ferme", "ferme-t", "fichent", "filme", "filtre", "finira", "finissaient", "finissait", "finissent", "finit", "fixe", "fixent", "flatte", "fleurissent", "flotte", "fonce", "fonctionnait", "fonctionne", "fonctionnent", "fond", "fondait", "fonde", "fondent", "font", "formaient", "forme", "forme-t", "forment", "fou", "fouette", "fouettent", "fouille", "fouillent", "fournissent", "fournit", "franchissaient", "frappa", "frappait", "frappe", "freine", "froid", "frotte", "fuit", "fument", "fusillent", "fut", "fâche", "félicitera", "fête", "fût", "gagnaient", "gagne", "gagne-t", "gagnent", "gagnera", "garantit", "gardaient", "gardait", "garde", "gardent", "gaspille", "germe", "gisait", "glisse", "glissent", "gobent", "gonfle", "gouvernait", "gouverne", "gouvernent", "graisse", "grande", "grandissent", "grandit", "gratte", "gravent", "grimpe", "grince", "grogne", "gronda", "gronde", "grossissaient", "grossisse", "grossit", "guide", "guident", "guérir", "gèle", "gère", "gênaient", "habillaient", "habillait", "habitait", "habite", "habitent", "habituât", "happe", "hiberne", "honoraient", "honore", "honorent", "hurla", "hurle", "hâta", "hésita", "hésite", "ici", "identifie", "ignorait", "ignore", "il", "illustre", "imaginait", "imagine", "imagine-t", "imite", "imitent", "implante", "importe", "impose", "impose-t", "imprime", "impriment", "incline", "indique", "indiquent", "inflige", "informe", "inquiètent", "inquiétait", "inquiétera", "insiste", "inspire", "inspirent", "inspiré", "installa", "installe", "installent", "installera", "installeront", "intercèdent", "interdisent", "interdit", "interpelle", "interprète", "interroge", "intervient", "introduit", "intéresse", "invente", "inventent", "invita", "invite", "invitera", "invoque", "ira", "iraient", "irait", "iront", "isole", "isolent", "jaillit", "jaunit", "je", "jeta", "jette", "jettent", "joignent", "joint", "jou", "jouaient", "jouait", "joue", "joue-t", "jouent", "juge", "jugea", "jugeait", "jugent", "jugera", "jura", "jure", "justifient", "klaxonne", "l", "l'a", "l'avait", "l'entend", "l'est", "l'y", "la", "laboure", "laissa", "laissaient", "laissait", "laisse", "laissent", "laissera", "lamente", "lance", "lançait", "lape", "lave", "le", "les", "levait", "lirait", "lisait", "lise", "lisent", "lit", "livrent", "logent", "longtemps", "lui", "lut", "luttaient", "luttait", "lutte", "lâche", "lèche", "lègue", "lève", "lèvent", "lèvera", "m", "m'a", "m'appelle", "m'avait", "m'en", "m'eût", "m'ont", "malaxe", "mang", "mange", "mange-t", "mangeaient", "mangeait", "mangent", "mangera", "manifestent", "manquait", "manque", "manquent", "manqueraient", "marchaient", "marchait", "marche", "marchent", "marchera", "marient", "marque", "martèle", "massaient", "maître", "me", "menace", "ment", "mentait", "mentira", "mesuraient", "mesurait", "mesure", "mesurent", "met", "mettait", "mette", "mettent", "mettre", "meurt", "miaule", "migre", "minent", "mit", "mobilise", "modifie", "modélise", "mont", "montait", "monte", "montent", "montra", "montrait", "montre", "montre-t", "montrent", "moquait", "moque", "moquent", "mord", "mouille", "mourut", "mousse", "multiplie", "multiplie-t", "multiplient", "murmura", "murmura-t", "murmure", "murmure-t", "mène", "mènent", "méfie", "mélange", "mélangent", "méritait", "mêlaient", "mêlent", "même", "n", "n'est", "nage", "nageaient", "nagent", "nagera", "naissent", "naviguaient", "naviguait", "naît", "ne", "neige", "neigeait", "nettoie", "nettoient", "noircit", "nomme", "note", "notent", "notre", "nourrissent", "nourrit", "nous", "nuance", "nuirait", "nuit", "négligent", "oblige", "obligent", "observa", "observait", "observe", "obsédait", "obtiennent", "obtient", "obtinrent", "obéissent", "obéit", "occupait", "occupe", "occupent", "offre", "offrent", "offrit", "on", "ondulaient", "ont", "opposait", "oppose", "ordonna", "ordonne", "organise", "organisent", "oriente", "orne", "osa", "osait", "ose", "osent", "ou", "oublie", "oublient", "oublierait", "ouvre", "ouvre-t", "ouvrent", "ouvrit", "ouvrît", "paie", "paient", "paissent", "par", "paraît", "paraîtrait", "parcourt", "parcourue", "pardonna", "pardonne", "parie", "parlaient", "parlait", "parle", "parle-t", "parlent", "part", "partage", "partageait", "partagent", "partagera", "partaient", "parte", "partent", "participe", "participent", "partira", "partirait", "partiront", "partit", "parut", "pas", "passait", "passe", "passe-t", "passent", "passera", "passerait", "passé", "payait", "peignaient", "peignait", "peignent", "peint", "penche", "penchent", "pensait", "pense", "pensent", "percent", "perd", "perde", "perdent", "perdit", "permet", "permettaient", "permettait", "permettent", "permettrait", "perpètre", "perpétue", "perçut", "pesait", "peut", "peuvent", "pillent", "piquent", "place", "place-t", "placerait", "plaide", "plaint", "plaisent", "plane", "planifie", "plantait", "plaça", "plaçait", "plaît", "pleurait", "pleure", "pleurent", "pleut", "pleuv", "pleuvait", "pleuve", "pleuvra", "pleuvrait", "plie", "ploie", "plonge", "plongea", "plongeait", "point", "pollinisent", "pollue", "polluent", "pompaient", "pompe", "pond", "portaient", "portait", "porte", "porte-t", "portent", "portrait", "posait", "pose", "posent", "possède", "possèdent", "pour", "pourra", "pourraient", "pourrait", "poursuit", "poursuivaient", "poursuivait", "poursuivent", "poussa", "pousse", "poussent", "pousseraient", "pousserait", "pouvaient", "pouvait", "premier", "première", "prenait", "prend", "prendra", "prendrait", "prenne", "prennent", "prescrit", "pressa", "pressait", "pressent", "pri", "priait", "prie", "prient", "pris", "prit", "proclament", "procédait", "produisaient", "produisent", "produisit", "produit", "profite", "profitent", "programme", "progresse", "projette", "projettent", "prolonge", "promet", "promettent", "promène", "prononce", "prononcent", "prononçait", "propage", "proposait", "propose", "propulse", "protège", "protègent", "protégeaient", "prouve", "prouvent", "provoque", "précisa", "précise", "précède", "préfère", "préfèrent", "préférait", "prélèvent", "préparait", "prépare", "prépare-t", "préparent", "présente", "présentent", "présentât", "présentèrent", "préside", "prétend", "prétendent", "prévient", "prévoit", "prévoyait", "prêterait", "publiaient", "publie", "publient", "puent", "puise", "puiss", "puisse", "puissent", "put", "pèse", "pèsent", "pédale", "périrent", "pétrit", "pêche", "pêchent", "qu'il", "qualifie", "quand", "que", "questionne", "qui", "quitte", "quittent", "quittera", "rabote", "rabotent", "raccroche", "racontait", "raconte", "raconte-t", "racontent", "racontera", "raconteraient", "raille", "raisonne", "rajoute", "ralentit", "ramasse", "ramène", "range", "rapetisse", "rapetissent", "rappelle", "rappellent", "rapporte", "rapportent", "rapproche", "rassemble", "rassemblent", "ratait", "rattache", "rebondit", "rebouche", "recevait", "recevront", "recharge", "recolle", "recommanda", "recommande", "recommence", "recommencerait", "reconnaît", "reconstitue", "recopiaient", "recopiait", "recopie", "recopient", "recouvre", "recouvrent", "recrutent", "recueille", "recule", "recycle", "recyclent", "redemande", "redescend", "redeviennent", "redevient", "redit", "redonne", "redoute", "redresse", "refermerait", "refroidit", "refusait", "refuse", "refuse-t", "refusent", "regarda", "regardait", "regarde", "regardent", "regrette", "regrettera", "regroupe", "regroupent", "rejette", "rejettent", "rejoignent", "rejoint", "rejoue", "reliait", "relie", "relient", "relisent", "relit", "relève", "remarque", "remercie", "remet", "remit", "remonte", "remontent", "remplace", "remplacent", "remplit", "remporte", "remue", "remuent", "rencontra", "rencontrait", "rencontre", "rencontrent", "rend", "rend-il", "rendait", "rende", "rendent", "rendra", "rendrait", "renforce", "renforcent", "renonce", "renonça", "renouvelle", "renouvellent", "renseignent", "rentra", "rentrait", "rentre", "rentrent", "rentrerait", "renvoie", "renvoient", "repart", "repartent", "repartirait", "repeint", "replace", "replante", "reporte", "repose", "repousse", "repoussent", "reprend", "reprennent", "reprochait", "reproche", "reproduisent", "reproduit", "représente", "représentent", "repère", "repèrent", "respecte", "respectent", "respire", "respirent", "ressemble", "ressemblent", "ressemblerait", "ressent", "ressentent", "resta", "restait", "reste", "reste-t", "restent", "restera", "resterait", "retarde", "retiennent", "retient", "retirait", "retire", "retombe", "retournait", "retourne", "retourne-t", "retrouvait", "retrouve", "retrouvent", "retrouveraient", "retrouverait", "revenait", "reverra", "reviendra", "reviendrait", "reviendront", "revienne", "reviennent", "revient", "revint", "revoit", "revît", "reçoit", "reçoive", "reçoivent", "riaient", "riait", "ridiculise", "rient", "rime", "riment", "rince", "risqua", "risquait", "risque", "risquent", "rit", "rompt", "ronge", "ronronne", "rotait", "rougissent", "roula", "roule", "route", "rouvre", "rythment", "râlait", "règle", "règne", "réagit", "réalisait", "réalisera", "réapparaît", "réarrangent", "réchauffe", "réchauffent", "réclame", "réclament", "récolte", "récure", "réduit", "réfléchissait", "réfléchit", "réfute", "régale", "réjouissait", "réorganisent", "répand", "répare", "réparent", "répartissent", "répond", "réponde", "répondent", "répondi-t", "répondit", "répondrait", "répète", "répète-t", "répètent", "répétait", "résiste", "résistent", "résonnaient", "résonnait", "résonne", "résout", "résume", "rétablit", "réunit", "réussirait", "réussiront", "réussit", "réutilise", "réveilla", "réveillait", "révoque", "révèle", "rêvait", "rêve", "rêvent", "s", "s'accorde", "s'agit", "s'arrête", "s'est", "s'épuise", "s'épuisent", "sa", "sache", "sai", "saigne", "saisissait", "saisit", "sait", "saluait", "salue", "saura", "saurait", "sauta", "saute", "sautent", "sauva", "sauve", "sauveront", "savaient", "savait", "savent", "scelle", "sculpte", "se", "secoue", "sema", "sembla", "semble", "sent", "sentait", "sentent", "sentirait", "sera", "sera-t", "seraient", "serait", "seront", "serrait", "serre", "sert", "servaient", "servait", "servent", "servira", "servit", "seule", "seyait", "si", "sifflaient", "sifflait", "siffle", "signale", "signalent", "signe", "signent", "signifie", "simplifie", "simule", "simulent", "situaient", "siège", "siègent", "siégeaient", "soi", "soient", "soignait", "soigne", "soignent", "soignerait", "soit", "solide", "son", "songeait", "sonnaient", "sonne", "sonnent", "sont", "sort", "sortait", "sortent", "sortira", "sortit", "sortît", "soucie", "soudent", "soufflaient", "soufflait", "souffle", "soufflent", "souffrait", "souffre", "souhaite", "souhaitent", "soulevait", "souligne", "soulève", "soumet", "soumettent", "soupira", "soupire", "soupçonnait", "soupçonne", "souriaient", "sourit", "sous", "soustrait", "soutient", "souvient", "standardise", "stocke", "stockent", "subit", "succèdent", "suffisent", "suffit", "suggère", "suit", "suite", "suivait", "suivent", "supportait", "supporte", "supprime", "sur", "surnommait", "surnomme", "surprit", "surtout", "surveille", "surveille-t", "survivent", "susciter", "sut", "sèche", "sème", "séchaient", "séparait", "sépare", "séparent", "t", "t'ont", "taillent", "tait", "tant", "tapait", "tape", "tard", "te", "tenaient", "tenait", "tend", "termine", "terminent", "teste", "the", "tiennent", "tient", "tinrent", "tinte", "tire", "tire-t", "tomba", "tombait", "tombe", "tombent", "tond", "tonne", "tord", "touchait", "touche", "touchent", "toujours", "tourna", "tournaient", "tourne", "tournent", "tournerait", "toussa", "trace", "tracent", "traduisait", "traduit", "trahit", "transforme", "transforme-t", "transforment", "transmet", "transmettent", "transpire", "transporte", "transporte-t", "transportent", "transpose", "travaillaient", "travaillait", "travaille", "travaillent", "traversa", "traverse", "traverse-t", "traversent", "traversera", "traînent", "trembla", "tremblait", "tremble", "trempait", "tremperait", "triche", "trichent", "trie", "trompaient", "trompait", "trompe", "trompent", "troublait", "trouble", "trouva", "trouvaient", "trouvait", "trouve", "trouvent", "trouvèrent", "trouvé", "très", "trébuche", "tua", "tuait", "tue", "tâte", "tète", "té", "témoigne", "un", "une", "unifie", "unit", "utilisaient", "utilisait", "utilise", "utilisent", "va", "va-t", "vaccinaient", "vainc", "valent", "valide", "vante", "varie", "vaut", "veille", "veillent", "venaient", "venait", "vend", "vendait", "vendent", "vendit", "venge", "vengera", "verraient", "verrait", "verse", "veuille", "veulent", "veut", "vexe", "vibre", "vibrent", "vida", "vident", "vieillissent", "vieillit", "viendra", "viendrait", "vienn", "vienne", "viennent", "vient", "vint", "virent", "vise", "visita", "visitaient", "visite", "visitent", "vit", "vivaient", "vivait", "vivent", "voie", "voient", "voir", "voit", "volaient", "volait", "vole", "volent", "vont", "votaient", "vote", "votent", "voteraient", "voudra", "voudraient", "voudrait", "voudront", "voulaient", "voulait", "voulut", "vous", "voyage", "voyage-t", "voyagea", "voyagent", "voyaient", "voyait", "vraie", "vraiment", "vécu", "vécurent", "vérifie", "vérifient", "vérifier", "y", "zozote", "à", "écarte", "écartent", "échange", "échangent", "échappe", "échoua", "éclairaient", "éclairait", "éclaire", "éclata", "éclate", "éclatent", "économise", "écoule", "écoutaient", "écoutait", "écoute", "écria", "écrie", "écrire", "écrit", "écrivaient", "écrivait", "écrivent", "écrivit", "égale", "élargissent", "élevaient", "élide", "élisent", "élit", "éloigne", "élut", "élève", "émerveille", "émet", "énonce", "épaissit", "épargne", "épaulent", "épouse", "éprouverait", "épuisait", "épuise", "épuisent", "équilibrent", "équipent", "équivalent", "équivaut", "ét", "étable", "établit", "étaient", "était", "éteignait", "éteignent", "éteignit", "éteint", "étend", "étendent", "éternua", "éternue", "étire", "étouffe", "étudiait", "étudie", "étudient", "été", "évapore", "éveille", "évident", "évite", "évolue", "évoluent", "évoque", "être", "ôta"];
    const FEM = ["abbaye", "abeil", "abeile", "abeille", "abominable", "absolue", "accumulation", "action", "activité", "actrice", "addition", "admiration", "adolescente", "adoration", "adresse", "affaire", "affiche", "affirmation", "afrique", "agglomération", "agriculture", "aiguille", "aile", "aire", "alimentation", "alliance", "alliée", "allocation", "allocution", "allée", "allégorie", "alêne", "amap", "ambulance", "amende", "amie", "amitié", "ammonite", "amphore", "ampoule", "amérique", "anagramme", "anaphore", "ancienne", "angoisse", "anguille", "annexe", "année", "antarctique", "antenne", "antilope", "antiphrase", "antithèse", "apostrophe", "apparition", "appli", "application", "apposition", "aquarelle", "araignée", "arbalète", "ardeur", "argumentation", "armature", "arme", "armure", "armée", "arrière", "asie", "assemblée", "assiette", "assiettée", "association", "assonance", "astuce", "atmosphère", "attaque", "atteinte", "attente", "attitude", "attraction", "auberge", "audience", "auge", "aurore", "australie", "australopithèque", "auto", "autobiographie", "autoroute", "avalanche", "aventure", "averse", "bactérie", "bague", "baguette", "baignade", "baignoir", "baignoire", "baisse", "balade", "balance", "balançoire", "baleine", "balise", "ballade", "balle", "bande", "banlieue", "banque", "banquise", "barbe", "barge", "barque", "barre", "barricade", "barrière", "base", "basilique", "basse", "bastille", "bataille", "batterie", "bbc", "bce", "beauce", "beauté", "belette", "belgique", "belle", "belote", "berceuse", "bergerie", "bergère", "berlue", "besogne", "bible", "bibliothèque", "bibliothécaire", "biche", "bile", "bille", "biodiversité", "biographie", "biologie", "bise", "bière", "blache", "blague", "blessure", "bleue", "blouse", "bnf", "bobine", "boisson", "bolivie", "bombe", "bonté", "borne", "botanique", "botte", "bouche", "boucherie", "boucle", "boue", "bougie", "bouillie", "bouilloire", "boulangerie", "boulangère", "boule", "bourgeoisie", "bourgogne", "bourse", "boussole", "bouteille", "boutique", "bouture", "bouée", "box", "boxe", "boîte", "braise", "branche", "brebis", "bresse", "bretagne", "briefve", "brillante", "brioche", "brique", "brise", "briser", "brièveté", "broderie", "brosse", "brouette", "brume", "bruyère", "brûlure", "bulgarie", "bulle", "butte", "buée", "bétonnière", "bêche", "bête", "bêtise", "cabane", "cabine", "cage", "caisse", "caissière", "calculatrice", "calculent", "calculette", "cale", "californie", "cam", "camargue", "camionnette", "campagne", "caméra", "cane", "canette", "canicule", "canne", "cantine", "cao", "capacité", "capitale", "capitulation", "capture", "caractéristique", "carafe", "caravane", "caravelle", "caricature", "carie", "carne", "carogne", "carotte", "carrière", "carte", "carène", "case", "casquette", "casserole", "catapulte", "catastrophe", "cathédrale", "cause", "causerie", "cave", "caverne", "ceca", "cee", "ceinture", "cellule", "cendre", "censure", "centaine", "centrale", "cerise", "certaine", "certitude", "cession", "chair", "chaise", "chaleur", "chaloupe", "chambre", "champagne", "championne", "chance", "changer", "chanson", "chanta", "chanterai", "chanterait", "chanteuse", "chapelle", "charade", "charente", "charge", "charpente", "charrette", "charrue", "charte", "chasse", "chasseuse", "chatte", "chaudière", "chaussure", "chauve", "chaux", "chaîne", "cheffe", "cheminée", "chemise", "chenille", "cheville", "chimie", "chine", "chlorophylle", "chocolaterie", "chorale", "chose", "choucroute", "chouette", "chronophotographie", "chrysalide", "chrétienté", "chute", "chèvre", "cible", "cide", "cigale", "cigarette", "cigogne", "cime", "cinquantaine", "ciotat", "circonstance", "circulation", "cire", "citadelle", "citoyenne", "citoyenneté", "citronnade", "citrouille", "cité", "civilisation", "claire", "clairière", "classe", "classer", "classification", "clef", "clepsydre", "cloche", "clochette", "clé", "clôture", "cnil", "coccinelle", "cochonne", "cohabitation", "coiffeuse", "coiffure", "collaboration", "collecte", "collection", "colline", "collision", "collusion", "colombe", "colombie", "colonie", "colonisation", "colonne", "colorier", "colère", "combattre", "combinaison", "combustion", "commence", "commente", "commission", "commode", "communauté", "commune", "communion", "compagnie", "comparaison", "compléter", "composition", "compression", "compréhension", "comptabilité", "comptine", "compétence", "compétition", "comtesse", "comète", "comédie", "comédienne", "concentration", "conception", "concession", "conclusion", "concordance", "concurrence", "condamnait", "condamnation", "condensation", "condition", "confiance", "configuration", "confirment", "confiture", "conformité", "confusion", "conférence", "conjecture", "conjonction", "conjonctive", "conjoncture", "conjugaison", "connaissance", "connexion", "conquête", "conscience", "conservation", "consigne", "console", "consommation", "consonne", "constante", "constate", "constitution", "construction", "conséquence", "contagion", "contenir", "conteuse", "contrainte", "contraposée", "contravention", "contredanse", "convention", "conversation", "conversion", "coopération", "copie", "coque", "coquille", "corbeille", "corde", "cordillère", "corne", "cornemuse", "correction", "corriger", "corruption", "corse", "corvée", "corée", "cotisation", "couche", "couleur", "coulée", "coupe", "coupole", "cour", "courbe", "courgette", "couronne", "courroie", "course", "courte", "cousine", "couture", "couturière", "couverture", "couveuse", "couvre", "couvrir", "craie", "craint", "crainte", "crampe", "cravate", "criais", "crierai", "crique", "crise", "critique", "criée", "croatie", "croisade", "croissance", "croisée", "croix", "croyance", "cruauté", "cruche", "crue", "crypte", "cryptographie", "crème", "crète", "création", "créatrice", "créature", "crêpe", "crête", "cueillette", "cuillère", "cuisine", "cuisinière", "cuisse", "cuisson", "culpabilité", "culture", "curiethérapie", "curiosité", "cuve", "cybersécurité", "cène", "cédille", "cérémonie", "côte", "dalle", "dame", "danse", "danseuse", "date", "datte", "del", "delorean", "demander", "demeure", "demoiselle", "densité", "dent", "dentelle", "dentellière", "descente", "description", "destinée", "destruction", "dette", "devinette", "devinière", "devise", "diagonale", "dictature", "dictée", "didascalie", "diffamation", "difficulté", "différence", "digestion", "dignité", "digue", "diligence", "diode", "direction", "directrice", "dirige", "dirigeait", "disant", "discipline", "discrimination", "discussion", "disme", "disparition", "dispersion", "disposition", "dispute", "dissolution", "distance", "distribuer", "diversité", "divine", "division", "dizaine", "domestication", "domination", "dordogne", "dorsale", "dot", "douce", "douceur", "douche", "douleur", "douzaine", "draisienne", "droite", "duchesse", "dune", "durance", "dure", "dureté", "durée", "dynamo", "dynastie", "dyslexie", "décantation", "décennie", "décharge", "déchéance", "décision", "déclaration", "déclassée", "décolonisation", "décompose", "décomposition", "décoration", "découverte", "déesse", "défaite", "défendre", "défense", "définition", "déforestation", "déformer", "dégradation", "dégustation", "délicieuse", "délocalisation", "démocratie", "démolition", "démonstration", "dépanneuse", "dépendance", "déplia", "déportation", "dépêche", "dérivation", "dérive", "déroulant", "désertification", "désobéissance", "détermination", "détruit", "dîme", "eau", "effraction", "empreinte", "enceinte", "encore", "encre", "enfance", "enluminure", "enquête", "enquêtrice", "entente", "entraide", "entreprise", "entrée", "enveloppe", "envie", "erreur", "escarpolette", "espagne", "espèce", "espérance", "estimation", "europe", "exagération", "excellente", "exception", "exclamation", "excuse", "exigence", "expansion", "explication", "explique", "exploitation", "exploration", "explosion", "exposition", "expression", "expédition", "expérience", "exquise", "extrémité", "fable", "fabrication", "face", "factrice", "facture", "faculté", "faible", "faiblesse", "faille", "faim", "faisait", "falaise", "famille", "famine", "fanfare", "fange", "fantaisie", "farce", "farine", "fatalité", "fatigue", "faune", "fausse", "faute", "favela", "façade", "façon", "femelle", "femme", "fenêtre", "ferme", "fermentation", "fermerons", "fermeture", "fermière", "feuil", "feuile", "feuille", "fibre", "ficelle", "fiche", "fidélité", "fierté", "figue", "figure", "file", "fill", "fille", "fillette", "filtrant", "filtration", "fin", "finale", "finance", "fine", "finesse", "finlande", "fissure", "fit", "fixent", "fixer", "fièvre", "flamme", "flaque", "fleur", "flexion", "floraison", "flore", "flotte", "flèche", "flûte", "focalisation", "foi", "foire", "fois", "folie", "folle", "fonction", "fondation", "fonde", "fontaine", "fonte", "for", "force", "ford", "forge", "formation", "forme", "formule", "forte", "fortune", "forêt", "fosse", "foudre", "fouille", "foule", "fouris", "fourmi", "fourmilière", "fournaise", "fournée", "fourrure", "fraction", "fracture", "fragilité", "fraise", "france", "francophonie", "française", "fraternité", "fraîcheur", "freiner", "fresque", "frise", "frontière", "frustration", "fréquence", "fuite", "fumerolle", "fumée", "fusion", "fusée", "future", "fécondation", "fécondité", "fédération", "fée", "félicite", "féodalité", "fête", "gabelle", "galerie", "galette", "galope", "galère", "garantie", "gardent", "gare", "garenne", "garonne", "gated", "gauche", "gaule", "gazelle", "gelée", "gendarmerie", "gentillesse", "gentrification", "germination", "gestapo", "gibelotte", "gifle", "gigantesque", "girafe", "girouette", "gla", "glace", "glande", "glisse", "gloire", "glu", "glycine", "gomme", "gondole", "gorge", "gourde", "goutte", "gouttière", "gouvernante", "gradation", "graine", "graisse", "grammaire", "grande", "grandeur", "grange", "grappe", "gratuité", "grave", "gravitation", "gravité", "gravure", "grenouille", "grimace", "grippe", "gronder", "grosse", "grossesse", "grotte", "grue", "grâce", "grèce", "grève", "grêle", "guadeloupe", "guerre", "guigne", "guillette", "guinguette", "guirlande", "guitare", "guyane", "guérison", "géante", "génération", "générosité", "géode", "géographie", "géologie", "géométrie", "géothermie", "habitude", "hache", "haie", "haine", "hausse", "haute", "hauteur", "havane", "haye", "herbe", "heure", "hirondelle", "histoire", "hiérarchie", "hollande", "homothétie", "hongrie", "honte", "horloge", "hormone", "houppelande", "huile", "humanité", "humiliation", "hutte", "hyperbole", "hypothèse", "hâte", "hécatombe", "hélice", "héroïne", "hésitation", "hôtesse", "idée", "iie", "iiie", "illustration", "image", "immobilité", "impression", "imprimante", "imprimerie", "impulsion", "inclination", "incohérence", "inconnue", "inde", "indication", "indignation", "industrie", "infinité", "influence", "information", "infox", "infraction", "inférence", "initiative", "injonction", "injuste", "injustice", "inondation", "inscription", "institution", "instruction", "insulte", "insurrection", "intelligence", "intensité", "intention", "interface", "interjection", "interprétation", "interrogation", "interview", "intonation", "invention", "invitation", "inégalité", "inéquation", "ire", "irrigation", "irruption", "ive", "jalousie", "jamais", "jambe", "jetée", "jeunesse", "joconde", "joie", "jolie", "jonction", "jonglerie", "jouissance", "journée", "joute", "juger", "jument", "jungle", "jupe", "justice", "justification", "justifier", "kermesse", "kunstkamera", "kératine", "lagune", "laideur", "laine", "laitière", "laitue", "lame", "lampe", "langue", "lanterna", "lanterne", "laponie", "larme", "larve", "latitude", "lavande", "lave", "laïcité", "lecture", "led", "lenteur", "lentille", "lettonie", "lettre", "levure", "leçon", "liaison", "libation", "liberté", "libre", "libye", "libération", "licorne", "lieue", "ligne", "ligue", "limace", "limaille", "limite", "limonade", "linguistique", "linnée", "lise", "lisent", "liseuse", "lisière", "liste", "lithosphère", "litote", "littoralisation", "littérature", "lituanie", "locomotive", "locution", "logique", "loi", "lointaine", "loire", "longe", "longitude", "longue", "longueur", "loreleï", "lorraine", "loterie", "louche", "loue", "loupe", "lourde", "lucarne", "luciole", "lueur", "lumière", "lune", "lunette", "lutte", "lyre", "lèpre", "légende", "légion", "léo", "machine", "macédoine", "madeleine", "magicienne", "magie", "magnitude", "mai", "main", "maintenance", "mairie", "maison", "majesté", "majorité", "majuscule", "maladie", "maladresse", "malle", "malnutrition", "maman", "manche", "manette", "mangea", "mangeait", "mangeoire", "manifestation", "manipulation", "manipule", "manivelle", "manière", "mansarde", "manufacture", "maquette", "marchande", "marchandise", "marche", "mare", "marelle", "marge", "marianne", "marine", "marionnette", "maritimisation", "mariée", "marmelade", "marne", "marque", "marquise", "marseillaise", "martinique", "marâtre", "marée", "masse", "mathématicienne", "matinée", "matière", "matrice", "mauritanie", "maxime", "maîtresse", "maîtrise", "mecque", "megalopolis", "meilleure", "membrane", "menace", "menacent", "mer", "messe", "meule", "meuse", "mienne", "migration", "mine", "minoterie", "minute", "mise", "mission", "misère", "mitose", "miviludes", "mixité", "mobilisation", "modalisation", "modernité", "modification", "modélisation", "moelle", "moindre", "moisissure", "moisson", "moissonneuse", "moitié", "molécule", "momie", "monarchie", "mondialisation", "mongolie", "monnaie", "montagne", "montgolfière", "montrer", "montrerons", "montée", "moquerie", "morale", "mordre", "mort", "mortalité", "morue", "mosaïque", "moselle", "mosquée", "moto", "motte", "mouche", "mouette", "moustache", "moyenne", "mue", "muette", "multiplication", "multitude", "muqueuse", "muse", "musique", "mutation", "mythologie", "mâchoire", "mèche", "mère", "mécanique", "méchante", "médaille", "médecine", "médiane", "médiathèque", "médiatrice", "méditation", "méditerranée", "méduse", "méfiance", "mégalopole", "mégapole", "méiose", "mélancolie", "mélodie", "mémoire", "ménopause", "mésange", "mésopotamie", "métamorphose", "métaphore", "méthode", "métropole", "métropolisation", "météo", "météorite", "météorologie", "mêlée", "nacelle", "nage", "naissance", "nappe", "narbonnaise", "narratrice", "nasa", "nasse", "natalité", "natation", "nation", "national", "nationalité", "nature", "navette", "naïveté", "nef", "neige", "nettoie", "neutralité", "noblesse", "noire", "noisette", "noix", "nominalisation", "nommer", "non", "normandie", "norvège", "notation", "note", "notice", "notion", "nounou", "nourriture", "nouvelle", "novempopulanie", "novlangue", "nuit", "nuits", "numismatique", "nuque", "nutrition", "nuée", "nymphe", "nébuleuse", "nécropole", "négation", "oasis", "obligation", "oblongue", "obscure", "obscurité", "observation", "occasion", "occupation", "odeur", "oie", "olive", "onde", "ong", "onomatopée", "onu", "opinion", "opposition", "opération", "opératrice", "orange", "ordonnance", "oreille", "organisation", "orientation", "origine", "orthographe", "ouverture", "pac", "pagaie", "page", "paille", "paire", "paix", "palette", "palissade", "palme", "pandémie", "pangée", "panne", "panthère", "pantoufle", "paramécie", "pareille", "parenté", "paresse", "parité", "paroi", "paroisse", "parole", "part", "partager", "participiale", "particularité", "partie", "partielle", "partition", "parure", "parution", "pascaline", "passagère", "passion", "passionne", "passionnée", "pasteurisation", "patience", "patinoire", "patrie", "patte", "paume", "pause", "pauvreté", "paysanne", "peau", "peignait", "peine", "peinture", "pelisse", "pelle", "pelleteuse", "pelletée", "pelote", "pelouse", "pension", "pensée", "pente", "perd", "perdre", "perle", "permanence", "permission", "perpendiculaire", "perse", "persistance", "personnalité", "personne", "personnification", "personnifie", "perspective", "persécution", "persévérance", "perte", "peste", "peur", "phagocytose", "phalène", "pharmacie", "philatélie", "philosophie", "photo", "photocopie", "photocopieuse", "photographie", "photosynthèse", "phrase", "physique", "piece", "pierre", "pile", "pilule", "pince", "pinta", "pioche", "pipe", "pipistrelle", "piqûre", "pirogue", "piscine", "piste", "pitié", "pizza", "pièce", "place", "plage", "plaine", "plaisanterie", "planche", "plantation", "plante", "planète", "plaque", "plata", "plate", "pleine", "plonge", "plongée", "pluie", "plume", "plupart", "pléiade", "pnyx", "poche", "poignée", "pointe", "pointure", "poire", "poitrine", "police", "politesse", "politique", "pollution", "pologne", "polynésie", "pommade", "pomme", "pompe", "ponctuation", "ponctuer", "population", "porcelaine", "porte", "portion", "portée", "pose", "position", "possibilité", "possonnière", "posséder", "postai", "posterai", "postériorité", "postérité", "poterie", "potion", "poubelle", "poudre", "pouilleuse", "poule", "poulie", "poupée", "poursuite", "poussière", "poutre", "poésie", "presqu", "presse", "pression", "preuve", "princesse", "principale", "priorité", "prise", "prison", "prière", "probabilité", "problématique", "prochaine", "proclamation", "procuration", "production", "professeure", "profondeur", "programmation", "progression", "proie", "projection", "promenade", "promesse", "promotion", "promulgue", "prononciation", "propagande", "propagation", "prophétie", "proportion", "proportionnalité", "proposition", "propreté", "propriété", "prose", "prospérité", "protection", "protectrice", "protégeaient", "protégeait", "protéger", "proue", "provence", "province", "prune", "prusse", "précision", "préhistoire", "prépare", "préposition", "présence", "présentation", "présente", "présomption", "prétendue", "prévention", "prévision", "prêtresse", "puberté", "publicité", "publier", "puce", "puissance", "punition", "pyramide", "pythie", "pâte", "pâtissière", "pâtée", "pédale", "pénicilline", "péninsule", "pénombre", "période", "périphrase", "périphérie", "périurbanisation", "pétanque", "pétition", "pêche", "qualité", "quantité", "quarantaine", "querelle", "question", "queue", "quinzaine", "quittent", "quitter", "quête", "raccompagna", "race", "racine", "raconte", "radio", "radioactivité", "radiographie", "radiothérapie", "rafale", "raffinerie", "rafle", "rage", "raison", "ralentissent", "rame", "rampe", "ramée", "rance", "randonnée", "rançon", "rapidité", "rapporte", "raquette", "rattache", "recette", "recevra", "recharge", "recherche", "recommencer", "reconnaissance", "reconnaît", "reconstitue", "reconstitution", "reconstruction", "recrudescence", "rectitude", "redingote", "redoute", "refaire", "regarda", "regardaient", "regardait", "regardons", "reine", "rejoindre", "rejouer", "relation", "relative", "relativité", "relaxation", "relecture", "relie", "relier", "religion", "relocalisation", "remarque", "remet", "remettre", "remise", "remplir", "renaissance", "rencontre", "rendit", "rentrée", "renverse", "renverser", "renvoie", "reporte", "reprise", "reproduction", "représentation", "représente", "respecter", "respiration", "responsabilité", "ressource", "restauration", "retenue", "retouche", "retravailleras", "revanche", "revue", "richesse", "rigueur", "rime", "rince", "rive", "rivière", "robe", "roche", "rochelle", "rocket", "romaine", "romancière", "romanisation", "rome", "ronde", "rosace", "rose", "rosée", "rotation", "roue", "rouille", "roumanie", "route", "royal", "royauté", "ruade", "ruche", "rue", "ruelle", "ruine", "ruse", "russie", "rust", "ruée", "règle", "réaction", "réalisatrice", "réalité", "réception", "réchauffer", "réciproque", "récitation", "récolte", "récompense", "réconciliation", "récré", "récréation", "récupération", "rédaction", "réduction", "réduire", "réduit", "réflexion", "réforme", "régate", "région", "réglette", "régularité", "réhabilitation", "répand", "réparation", "réplique", "réponse", "répression", "république", "répétition", "réservation", "réserve", "résignation", "résistance", "résolution", "résonance", "réunion", "réussite", "révision", "révocation", "révolte", "révolution", "révèle", "révélation", "révérence", "réédition", "saga", "sagesse", "saint", "sainte", "saisie", "saison", "salade", "saleté", "salinas", "salissure", "salive", "salle", "sanguine", "santa", "santé", "sarthe", "satire", "satisfaction", "satisfaire", "sauce", "sauterelle", "sauvagerie", "sauver", "savante", "savoie", "saône", "scala", "scie", "science", "sciure", "sculpture", "scène", "seconde", "seigneurie", "seiko", "seine", "selle", "semaine", "semeuse", "semoule", "sensation", "serbie", "seringue", "serre", "serrure", "servante", "serveuse", "serviette", "servir", "session", "shoah", "sibérie", "sicile", "sienne", "sieste", "signature", "silhouette", "silicon", "simplification", "simplifier", "simulation", "simuler", "sinon", "sirène", "situation", "slovaquie", "slovénie", "sncf", "société", "soie", "soif", "soigne", "soignent", "soignerai", "soignerait", "soirée", "soixantaine", "soixante", "sole", "solidarité", "solidification", "solitude", "sollicitation", "solution", "somalie", "sombre", "somme", "sonnerie", "sonnette", "sorbonne", "sorcière", "sorte", "sortie", "souche", "soucoupe", "soudure", "souffrance", "souhaite", "souillure", "soulever", "soupe", "soupière", "souplesse", "source", "souris", "soustraction", "souveraineté", "sphère", "spore", "spécialité", "spéléologie", "stagiaire", "station", "statue", "stichomythie", "stocke", "stocker", "stratégie", "strophe", "structure", "stèle", "sténographie", "subduction", "subit", "submersion", "subordonnée", "subvention", "succession", "sueur", "suisse", "suite", "suivante", "summa", "sun", "superficie", "supporte", "supposition", "suppression", "surexploitation", "surface", "surnomment", "surprise", "surpêche", "surveillance", "surveillante", "survie", "survivante", "suède", "syllabe", "symphonie", "symétrie", "synapse", "syntaxe", "synthèse", "syrie", "sève", "séance", "sécante", "sécheresse", "sécurité", "ségrégation", "sélection", "séparation", "série", "sœur", "table", "tablette", "tache", "taille", "tamise", "tangente", "tanière", "tante", "tapisserie", "tarière", "tarte", "tartine", "tasmanie", "tasse", "tate", "taupe", "taxe", "tchéquie", "technique", "technologie", "tectonique", "telle", "tempe", "température", "tempête", "tend", "tendresse", "teneur", "tension", "tentation", "tentative", "tente", "terminaison", "termine", "terrasse", "terre", "terreur", "tester", "testostérone", "thaïlande", "thèse", "thénardier", "théorie", "tienne", "tige", "timidité", "tirade", "toge", "toile", "toise", "tolérance", "tomate", "tombe", "tombola", "tondeuse", "tonne", "torah", "torche", "tornade", "torsion", "tortue", "torturaient", "torture", "totale", "totalité", "touche", "touffe", "toupie", "tourbe", "tourne", "tournure", "toute", "trace", "tracent", "trachée", "traction", "tradition", "traduction", "traduit", "tragi", "tragédie", "trahison", "traite", "trajectoire", "tranchée", "transformant", "transformation", "transforme", "transfusion", "transition", "translation", "transmission", "transpiration", "transporte", "transportent", "traverse", "traversée", "trentaine", "triangulation", "tribune", "trigonométrie", "trilatération", "triple", "triste", "tristesse", "troade", "trompe", "tromperie", "trompette", "tronçonneuse", "trottinette", "troubles", "troupe", "trousse", "trouvaient", "trouvail", "trouvaile", "trouvaille", "trouves", "truelle", "truite", "trêve", "tsf", "tumeur", "tunisie", "turquie", "tuée", "tyrannie", "tâche", "tène", "télé", "télécommande", "télégraphie", "télévision", "ténacité", "tête", "union", "unité", "université", "urne", "urss", "usine", "vaccination", "vaccine", "vache", "vague", "vaisselle", "valeur", "valider", "valise", "vallière", "vallée", "valse", "vanille", "vanité", "vanoise", "vapeur", "vaporisation", "variable", "variante", "varicelle", "variole", "vedette", "veille", "veilleuse", "veine", "vengeance", "vente", "ventriloquie", "verdure", "verra", "verrerie", "verrière", "verront", "versification", "version", "verte", "verticale", "vertèbre", "vessie", "veste", "viande", "vibration", "victime", "victoire", "victoria", "vida", "vidange", "vidéo", "vie", "vieille", "vieillesse", "vierge", "vigie", "vigne", "vignette", "villa", "ville", "villette", "vinaigrette", "vingeanne", "vingtaine", "violence", "violente", "vipère", "virgule", "vis", "visioconférence", "vision", "visite", "visitent", "visiter", "visualiser", "vite", "vitesse", "vitre", "vitrine", "voie", "voisine", "voiture", "voix", "volga", "volonté", "voyaient", "voyelle", "voûte", "vraie", "vue", "vulnérabilité", "végétation", "vélocité", "vénus", "vénérable", "vérification", "vérifie", "véritable", "vérité", "wallace", "wayback", "zee", "ziggourat", "zone", "zoologie", "échelle", "éclaircie", "éclipse", "école", "écorce", "écriture", "édition", "éducation", "égalité", "église", "élection", "électricité", "électrocution", "éléphante", "émission", "émotion", "énergie", "énigme", "énumération", "éolienne", "épaisse", "épaisseur", "épidémie", "épigramme", "épine", "épique", "épluchure", "éponge", "épopée", "époque", "épreuve", "éprouvette", "épée", "équation", "équerre", "équipe", "éruption", "étagère", "étape", "étendue", "étincelle", "étiquette", "étoile", "étonnante", "étrange", "étude", "étymologie", "évidence", "évolution", "île", "œuvre"];
    const MASC = ["abaque", "abordage", "abri", "accent", "accident", "accord", "accusé", "accélérateur", "achat", "acide", "acrostiche", "acteur", "actionneur", "adjectif", "adolescent", "adulte", "adverbe", "affront", "affrontement", "agent", "agneau", "agrandissement", "agriculteur", "agrément", "aigle", "aigu", "aiguilleur", "aille", "aimant", "air", "albatros", "album", "alexandrin", "algorithme", "aliment", "aller", "allié", "almanach", "alpiniste", "alternateur", "aléa", "ambassadeur", "ami", "amour", "amphithéâtre", "ampère", "ampèremètre", "analphabète", "ancien", "ancêtre", "ange", "angle", "animal", "anneau", "anonyme", "ans", "antibiotique", "anticorps", "antivirus", "antivol", "antonyme", "antécédent", "anémomètre", "aparté", "appareil", "appartement", "appel", "appelle", "applaudit", "apple", "apprenti", "appétit", "aquarium", "aqueduc", "arachnide", "arbre", "arc", "archipel", "architecte", "archéologue", "argent", "argument", "arrogant", "arrosoir", "arrêt", "art", "article", "artisan", "artiste", "ascenseur", "aspirateur", "assemblage", "asticot", "astrolabe", "astronaute", "astronome", "atelier", "athlète", "atlas", "atome", "attend", "attribut", "auditoire", "aujourd", "autel", "auteur", "autobus", "autographe", "automate", "autoportrait", "aux", "auxiliaire", "avait", "avantage", "avare", "avec", "avertissement", "aviateur", "avion", "avis", "avocat", "axe", "aéronef", "aéroport", "bac", "baccalauréat", "bain", "baiser", "bal", "balancier", "balcon", "balisage", "ballon", "banc", "bandeau", "bandit", "bangladesh", "banquet", "banquier", "baptême", "baquet", "barbier", "baril", "baromètre", "barrage", "barème", "bas", "basket", "bassin", "bat", "bateau", "battle", "beagle", "beau", "bec", "beffroi", "bel", "belvédère", "benelux", "berce", "berceau", "bercer", "berger", "bernin", "bescherelle", "besoin", "beurre", "bgg", "biathlon", "bidonville", "bien", "bientôt", "bienveillant", "biface", "bijou", "bilan", "bilingue", "billard", "billet", "binaire", "bio", "biologiste", "bipède", "biscuit", "bison", "bit", "bivouac", "blackjack", "blaireau", "blanc", "blessé", "bleu", "blizzard", "bloc", "bluetooth", "blé", "bmx", "bois", "boit", "bol", "bombardement", "bond", "bonheur", "bonhomme", "bonnet", "bonus", "bord", "boson", "bosphore", "bouc", "boucher", "bouchon", "bouclier", "bouillon", "boulanger", "bouledogue", "boulet", "boulevard", "boulier", "bouquet", "bourdonnement", "bourg", "bourgeois", "bout", "bouton", "bowling", "boxeur", "boycott", "boîtier", "braille", "bras", "brave", "brevet", "brexit", "bricolage", "brin", "briquet", "bris", "brocanteur", "brocart", "brochet", "bronze", "brossage", "brouet", "brouillard", "brouillon", "bruit", "brun", "brésil", "brûle", "brûleur", "bts", "budget", "buffet", "bug", "bulletin", "bureau", "burj", "bus", "buste", "but", "butin", "buzzer", "bâtiment", "bâton", "béarn", "bébé", "bénévole", "béret", "béton", "bûcher", "bûcheron", "bœuf", "cabillaud", "cabinet", "cabri", "cacao", "cacaoyer", "caces", "cachent", "cacher", "cachet", "cadastre", "cadavre", "cadeau", "cadenas", "cadran", "cadre", "café", "cahier", "caillou", "caire", "caissier", "calame", "calcaire", "calcium", "calcul", "calembour", "calendrier", "calife", "calligramme", "calligraphe", "calme", "camarade", "cambodge", "cambriolage", "camembert", "cameroun", "camion", "camp", "campement", "camphrier", "canada", "canal", "canapé", "canard", "cancre", "candidat", "caneton", "caniche", "canon", "canot", "canoë", "cantal", "caoutchouc", "cap", "capitaine", "capital", "capitalisme", "capitole", "capot", "capteur", "car", "caractère", "caractérise", "caravage", "carbone", "carburant", "cardinal", "caresse", "caresser", "caricaturiste", "cariste", "carnassier", "carnaval", "carnet", "carnivore", "carrelage", "carreleur", "carrosse", "carrousel", "carré", "cartable", "carton", "cas", "casier", "casque", "casse", "castor", "catalogue", "catholique", "cavalier", "cbd", "cdi", "cent", "centenaire", "centilitre", "centimètre", "centre", "cercle", "cercueil", "cerf", "cerisier", "cern", "certain", "certificat", "cerveau", "cervelet", "ceste", "chagrin", "chalet", "chalut", "chalutier", "chameau", "champ", "champignon", "champion", "change", "changement", "chanois", "chant", "chantant", "chante", "chanteur", "chantier", "chapeau", "chapiteau", "chapitre", "char", "charbon", "chargement", "chargeur", "chariot", "charleston", "charme", "charmeur", "charpentier", "charretier", "chassent", "chasser", "chasseur", "chat", "chaton", "chaud", "chaudement", "chauffage", "chauffant", "chauffe", "chauffer", "chauffeur", "chef", "chemin", "cherchait", "cherche", "chercher", "chercheur", "cheval", "chevalier", "cheveu", "chevreau", "chez", "chien", "chiffre", "chiffrement", "chili", "chimiste", "chimpanzé", "chinois", "chiot", "chirurgien", "chloroplaste", "choc", "chocolat", "chocolatier", "choix", "choléra", "chou", "chouchou", "christianisme", "chromosome", "chronomètre", "chronotachygraphe", "chuchote", "château", "chêne", "chômage", "chœur", "cid", "ciel", "cimetière", "cinquantième", "ciné", "cinéma", "cinématographe", "cinéphile", "circonflexe", "circuit", "cirque", "citoyen", "civisme", "clapotement", "classement", "classicisme", "clavier", "clergé", "clic", "client", "climat", "clocher", "cloporte", "clos", "clou", "cloud", "clown", "cloître", "club", "cluedo", "cnr", "cochon", "cod", "codage", "code", "coefficient", "coffre", "coffret", "coi", "coiffeur", "coin", "colis", "colisée", "collegium", "collier", "collège", "colonel", "colorer", "combat", "combattent", "comburant", "combustible", "comique", "comité", "commandant", "comme", "commentaire", "commerce", "commerçant", "commissaire", "communisme", "compagnon", "compare", "compas", "complice", "compliment", "complotisme", "complète", "complément", "comportement", "composant", "compositeur", "compost", "composteur", "comprendre", "comprimer", "comprimé", "comptable", "comptage", "compte", "compter", "compteur", "comptoir", "comte", "comté", "comédien", "concert", "concile", "concorde", "concours", "condamna", "condamne", "conditionnel", "conducteur", "conduire", "confirmer", "conflit", "confondre", "confort", "congeler", "congo", "congrès", "congèle", "conjuguer", "connais", "connaissaient", "connaissait", "connaître", "connecteur", "conquérant", "conseil", "conseiller", "consentement", "conservateur", "constat", "constructeur", "construire", "construisent", "construit", "consul", "contact", "conte", "contemple", "conteneur", "contenu", "conteur", "continent", "contraire", "contraste", "contrat", "contrepoids", "contrôle", "contrôleur", "convertisseur", "copain", "copte", "coq", "coquillage", "coquin", "coran", "corbeau", "corbusier", "cordon", "cordonnet", "cordonnier", "cornet", "coron", "corps", "correcteur", "corrige", "cortège", "cos", "cosinus", "costume", "coton", "cou", "couchant", "coucher", "coude", "couloir", "coup", "coupable", "coupent", "couple", "courage", "courant", "coureur", "courlis", "couronnement", "courriel", "courrier", "cours", "court", "cousin", "coussin", "couteau", "couturier", "couvent", "couvercle", "couvreur", "covid", "covoiturage", "coéquipier", "coût", "crabe", "cran", "crapaud", "crash", "cratère", "crawl", "crayon", "credo", "creusot", "creux", "creuzot", "cri", "crible", "cricket", "crime", "criminel", "cristal", "croc", "crochet", "crocodile", "croiriez", "croiront", "croiseur", "croissant", "croit", "croquet", "cross", "croyait", "croyant", "crâne", "cube", "cubisme", "cueillir", "cuir", "cuisinier", "cuit", "cuivre", "culte", "cunéiforme", "curling", "curé", "cyberharcèlement", "cycle", "cyclisme", "cyclone", "cyclope", "cygne", "cylindre", "cytoplasme", "câble", "cône", "côté", "cœur", "dadaïsme", "daguerréotype", "daimôn", "dallage", "damier", "danemark", "danger", "dangereux", "danseur", "danube", "dauphin", "david", "de", "debout", "degré", "degrés", "delta", "deltaplane", "dentiste", "derrick", "derrière", "design", "despotisme", "dessalement", "dessein", "dessert", "dessin", "dessinateur", "dessous", "dessus", "destin", "destinataire", "deuil", "deux", "devient", "devine", "devoir", "diable", "diagnostic", "diagramme", "dialogue", "diamant", "diamètre", "diaporama", "dictateur", "dictionnaire", "dieu", "différend", "dilemme", "dimanche", "diminuer", "dinosaure", "dioxyde", "dioxygène", "diplodocus", "diplomate", "diplôme", "dira", "direct", "directeur", "dirigeant", "diriger", "disais", "discobole", "discours", "disent", "disjoncteur", "disparaître", "dispositif", "disque", "distingue", "distinguer", "distributeur", "dit", "divin", "diviseur", "dix", "dixième", "dns", "docteur", "document", "documentaire", "dodécaèdre", "doigt", "dollar", "dolmen", "domaine", "domestique", "domicile", "domino", "dompteur", "don", "donjon", "donne", "dont", "dopage", "dormeur", "dortoir", "dos", "dossier", "douanier", "double", "doublet", "doubs", "doucement", "doute", "doux", "dragon", "drame", "drapeau", "droit", "dromadaire", "drone", "druide", "drôle", "duc", "duel", "dynamomètre", "débarquement", "débat", "débauché", "débit", "début", "décalage", "décembre", "déchet", "décimal", "décimètre", "déclin", "décollage", "décomposeur", "décor", "décorateur", "décorer", "découpant", "découpe", "découvre", "découvrir", "découvriras", "décret", "décrivent", "déduire", "défaut", "défenseur", "défi", "défia", "défilé", "dégonflé", "déguisement", "déjeuner", "délit", "déluge", "délégué", "démon", "démonstratif", "démonter", "démotique", "déménagement", "dénombrement", "dénominateur", "dénouement", "dénuder", "départ", "département", "dépasser", "déplacement", "déplacer", "déploie", "dépose", "député", "dérange", "déroulement", "dérèglement", "désaccord", "désastre", "désert", "désigne", "désirant", "désordre", "détail", "détecteur", "détective", "déterminant", "détester", "détour", "détroit", "détruire", "développement", "développeur", "dévia", "dîner", "effectif", "effet", "effort", "embouteillage", "embryon", "empereur", "empire", "emploi", "employé", "encrier", "endroit", "enduit", "enf", "enfant", "engin", "engouement", "engrais", "engrenage", "enjeu", "ennemi", "enquêteur", "ensemble", "entier", "entonnoir", "entraîneur", "entrepôt", "entretien", "escalier", "escape", "escargot", "espace", "espion", "esprit", "essai", "est", "esterhazy", "euro", "européen", "excellent", "excès", "exemple", "exercice", "exode", "expatrié", "explorateur", "exposé", "extrait", "extraterrestre", "fablab", "fabuliste", "facteur", "fair", "fais", "faisaient", "faisant", "faiseur", "fait", "fameux", "fantaisiste", "fantastique", "fantôme", "farad", "faut", "fauteil", "fauteuil", "fauteuille", "favori", "fax", "façonner", "fer", "fera", "fermer", "fermier", "ferons", "festin", "festival", "feu", "feuillage", "feutre", "fichier", "fief", "figaro", "figurer", "fil", "filament", "filet", "film", "fils", "filtre", "finistère", "flacon", "flatte", "fleuriste", "fleuve", "flocon", "flotteur", "flyer", "foie", "foin", "fol", "fonctionnement", "fond", "fondateur", "fonds", "font", "football", "footing", "forcer", "foret", "forgeron", "fort", "forum", "forçat", "fossile", "fossé", "fou", "fouet", "four", "fournisseur", "fourré", "foyer", "fragile", "fragment", "fraisier", "franc", "français", "frappait", "frappe", "frapper", "frein", "freinage", "freine", "frelon", "frigo", "froid", "fromage", "fromager", "front", "frontispice", "frottement", "fruit", "frère", "fumoir", "fusil", "fut", "futur", "futuroscope", "fuyard", "félicitera", "félin", "féminin", "fœtus", "gagnant", "gaillard", "gallium", "galop", "gamin", "gamète", "gange", "gant", "gar", "garage", "garder", "gardien", "garçon", "gaspillage", "gaulois", "gaz", "gazon", "geai", "gel", "gendarme", "genou", "genre", "gentil", "gentilhomme", "gentleman", "geste", "gestionnaire", "ghana", "ghetto", "gibier", "giec", "gilet", "gisant", "glacier", "glaive", "gland", "glaçon", "glisser", "globe", "globule", "glucose", "gobelet", "gobi", "golf", "golfe", "goudron", "goulag", "goupil", "gourmand", "gouvernement", "goût", "goûtant", "goûter", "gps", "grain", "gramme", "gramophone", "grandit", "graphique", "graveur", "gravier", "grec", "greco", "grelot", "grenier", "grimpeur", "groenland", "grog", "gronde", "gros", "grossissement", "groupe", "grutier", "guerrier", "guetteur", "gui", "guide", "guidon", "gulf", "gymnase", "gyrophare", "gât", "gâteau", "gène", "géant", "génie", "génocide", "génois", "général", "générateur", "géographe", "géologue", "gérondif", "gênait", "gêne", "habitant", "habitat", "habite", "hachis", "hall", "hameau", "hamster", "hanap", "handball", "handicap", "hante", "harcèlement", "hardi", "haricot", "harnais", "hasard", "haut", "havre", "haïku", "hcr", "herbier", "herbivore", "hexagone", "hibou", "hip", "historien", "hiver", "hobbit", "hollandais", "homme", "homonyme", "homophone", "hongrois", "hoquet", "horla", "horloger", "html", "http", "https", "hub", "humain", "humaniste", "humoriste", "hypermarché", "hypertrucage", "hélicoptère", "hémicycle", "hémisphère", "hérisson", "héritage", "héron", "héros", "hôpital", "hôtel", "iceberg", "identifiant", "idéogramme", "igloo", "immeuble", "impact", "imparfait", "imprimeur", "impératif", "impôt", "incendie", "inconnu", "indice", "individu", "infinitif", "infirmier", "influenceur", "ingénieur", "innocent", "insecte", "insecticide", "inspecteur", "instant", "instrument", "insulaire", "intendant", "internat", "internet", "interrupteur", "inventeur", "invertébré", "ion", "isard", "isolant", "italien", "itinéraire", "jamaïcain", "jambon", "japon", "jardin", "jardinage", "jardinier", "jaune", "javelot", "jeton", "jette", "jettent", "jeu", "jeudi", "jongleur", "jouet", "joueur", "joule", "jour", "jourdain", "journal", "jours", "judaïsme", "judo", "juge", "jugement", "jugent", "jura", "juriste", "jury", "jus", "kangourou", "karaoké", "karting", "kenya", "kid", "kilimandjaro", "kilo", "kilogramme", "kilomètre", "kilowattheure", "kilt", "kinésithérapeute", "klaxon", "krach", "kyklôps", "képi", "laboratoire", "labour", "labrador", "labyrinthe", "lac", "lactose", "laissant", "laisse", "laissera", "lait", "laminoir", "lampadaire", "lancement", "lanceur", "landau", "langage", "lapereau", "lapin", "latin", "laurier", "lecteur", "lego", "lendemain", "les", "lest", "leurre", "levant", "lever", "levier", "lhc", "liban", "liber", "libraire", "lidar", "lien", "lieu", "lieutenant", "like", "lilliputien", "limon", "lincoln", "lincolnshire", "linge", "linguiste", "lion", "lionceau", "lionnais", "lipogramme", "liquide", "liras", "lit", "litige", "litre", "littoral", "littré", "livre", "livret", "livreur", "liège", "lièvre", "locataire", "logarithme", "logement", "logiciel", "logis", "logo", "loir", "loisir", "long", "lorax", "losange", "lotissement", "loto", "lotus", "loup", "lourd", "louvre", "loyer", "lundi", "lustre", "luth", "lutin", "luxe", "luxembourg", "lycée", "lys", "léger", "légionnaire", "légume", "lézard", "machaon", "macintosh", "magasin", "magasinier", "maghreb", "magicien", "magistrat", "magma", "magnifique", "magnétisme", "magnétophone", "magnétoscope", "maillot", "maintiennent", "maire", "majordome", "mal", "malade", "malaise", "malentendu", "malheur", "malheureux", "mali", "mammifère", "mammouth", "manchon", "manchot", "mandat", "manga", "mange", "mangent", "mangera", "mangerai", "mangeur", "manifeste", "manneken", "mannequin", "manoir", "manque", "mans", "manteau", "manuscrit", "manœuvre", "marais", "marathon", "maraîcher", "marbre", "marchand", "marcheur", "marché", "mardi", "mari", "mariage", "marin", "maroc", "maroni", "marquis", "marron", "marteau", "marteler", "martyr", "martyre", "maréchal", "masculin", "masque", "massacre", "massif", "mastermind", "match", "matelas", "mathématicien", "matin", "matou", "matériau", "matériel", "mauritshuis", "maximum", "maçon", "maître", "maïs", "meccano", "meilleur", "melon", "membre", "mendélévium", "meneur", "menhir", "mensonge", "menteur", "menton", "menuet", "menuisier", "mercredi", "mercure", "merle", "merveilleux", "message", "messager", "met", "mets", "metteur", "meunier", "meurtre", "meurtrier", "mexique", "miaulement", "microbe", "microcontrôleur", "microphone", "microprocesseur", "microscope", "midi", "miel", "mien", "mieux", "migrant", "milieu", "militaire", "mille", "milliar", "milliard", "milliardième", "millier", "millilitre", "millimètre", "million", "millième", "millénaire", "mimant", "mime", "minerai", "mineur", "ministre", "ministère", "minitel", "minotaure", "minéral", "miracle", "miroir", "misanthrope", "mississippi", "mistigri", "mistral", "misérable", "modifier", "modulor", "modèle", "modélise", "modélisme", "moi", "moignon", "moine", "mois", "mollusque", "moment", "momifient", "mon", "monastère", "monceau", "monde", "moniteur", "monologue", "monopoly", "monorail", "monothéisme", "monoxyde", "monsieur", "monstre", "mont", "montage", "monter", "montrent", "monument", "morceau", "morpion", "morse", "morts", "mot", "moteur", "motif", "mouchoir", "mouille", "moule", "moulin", "mousquetaire", "mouton", "mouvement", "moyen", "mozambique", "mucus", "mulot", "multimètre", "multiplie", "mur", "murmure", "muscle", "museau", "musicien", "musée", "muséum", "mutisme", "mystère", "mystérieux", "mythe", "mâle", "mât", "mètre", "mécanicien", "mécanisme", "mécène", "médaillon", "médecin", "média", "médicament", "mégaoctet", "mégaphone", "mékong", "mélange", "mémorial", "ménage", "ménisque", "méridien", "métal", "méthane", "métier", "métro", "météorologue", "nageur", "nain", "nan", "narrateur", "nationaliste", "naturalisme", "naturaliste", "naturel", "naufrage", "naufragé", "nautilus", "navetteur", "navigateur", "navire", "naïf", "nectar", "nerf", "nettoyage", "neuf", "neurone", "neveu", "newton", "nez", "nickel", "nid", "niger", "nigeria", "nil", "nitrate", "niveau", "noble", "noir", "nom", "nombre", "nombril", "nord", "notaire", "noter", "nourrissais", "nouveau", "nouvel", "noyau", "noyer", "nuage", "numérateur", "numérique", "numéro", "néant", "néerlandais", "négatif", "néolithique", "népal", "objectif", "objet", "observatoire", "obstacle", "obus", "obélisque", "octet", "oculaire", "océan", "officier", "ogre", "oignon", "ois", "oiseau", "olivier", "ombre", "omnivore", "oncle", "ongle", "onze", "oppidum", "oracle", "orage", "orateur", "orchestre", "ordinaire", "ordinateur", "ordre", "organe", "organigramme", "original", "orteil", "ossement", "ostracon", "ostrakon", "oublie", "ouragan", "ours", "outil", "ouvre", "ouvrier", "ovale", "ovule", "oxygène", "oxymore", "pacifique", "paie", "pain", "paintball", "pakistan", "palais", "paleis", "palindrome", "palmier", "palper", "paludier", "paléographe", "paléolithique", "paléontologue", "pamphlet", "pancrace", "pancréas", "pangramme", "panier", "panneau", "pansement", "panthéon", "pape", "papier", "papillon", "papyrus", "paquebot", "paquet", "parachute", "parachutisme", "parachutiste", "paradoxe", "paragraphe", "parallélogramme", "paramètre", "parapente", "parapentiste", "parapluie", "parasol", "paratonnerre", "parc", "parchemin", "parcours", "pardon", "pare", "parent", "parfait", "parfum", "parfumeur", "pari", "paris", "parisien", "parking", "parle", "parlement", "parquet", "partage", "partenaire", "parthénon", "parti", "participe", "pas", "passage", "passager", "passant", "passeport", "passeur", "passif", "passé", "pastel", "pasteur", "pasteuriser", "patient", "patinage", "patriarche", "patron", "pauvre", "pavage", "pavillon", "pavé", "pays", "paysage", "paysan", "pdf", "peignant", "peindre", "peint", "peintre", "pelage", "peloton", "penalty", "penchant", "pendu", "pendule", "penseur", "pentagone", "pentathlon", "perchoir", "permettent", "permis", "perroquet", "persan", "personnage", "pesant", "peser", "peu", "peuple", "peuplement", "peut", "pharaon", "phare", "pharmacien", "phi", "philanthrope", "philosophe", "philtre", "phonographe", "phoque", "phosphore", "photocopieur", "photographe", "photographiant", "photographier", "photographions", "physicien", "phénomène", "pian", "piano", "pib", "pic", "pictogramme", "pied", "pieu", "pigeon", "pignon", "pilier", "piller", "pilotage", "pilote", "pin", "pinceau", "pincent", "pinson", "pion", "pique", "piquet", "piratage", "pirate", "pire", "pis", "pissenlit", "pistolet", "piston", "piton", "pixel", "piège", "piédestal", "piéton", "placard", "placenta", "placer", "plafond", "plaignaient", "plaisir", "plan", "plancher", "plancton", "planisphère", "planning", "plastique", "plat", "plateau", "pliage", "plier", "plomb", "plombage", "plombier", "plongeon", "pluriel", "plurisystème", "plutôt", "pluviomètre", "plâtre", "plébiscite", "pneu", "podcast", "podium", "poi", "poids", "poil", "poing", "point", "pointeur", "pointillisme", "poinçon", "poirier", "poison", "poisson", "poissonnier", "polder", "policier", "polissage", "pollen", "polonium", "polyglotte", "polygone", "polythéisme", "pommier", "pompier", "poney", "pont", "populaire", "porcelet", "porche", "port", "portail", "portent", "porterons", "portrait", "portugais", "portugal", "positif", "possessif", "possible", "post", "pot", "potager", "potassium", "potier", "pou", "pouce", "poul", "poulailler", "poulain", "poulpe", "pouls", "poumon", "pourcentage", "pourquoi", "poursuit", "poussent", "pousser", "poussin", "pouvais", "pouvait", "pouvoir", "pouvons", "poème", "poète", "premier", "prenaient", "prennent", "pressoir", "primatice", "prince", "principal", "principe", "printemps", "prisme", "prisonnier", "privant", "privatif", "prix", "problème", "processeur", "prochain", "proche", "proclame", "procureur", "procès", "procédé", "prodige", "produire", "produit", "professeur", "programme", "progrès", "projecteur", "projet", "prolonge", "prolongement", "prolétariat", "promener", "promeneur", "promets", "prompteur", "pronom", "prophète", "propre", "protectionnisme", "protestant", "protocole", "prototypage", "prototype", "protègent", "prouvent", "prouver", "prouverait", "provençal", "proverbe", "provoquerait", "prudent", "pré", "préau", "précepteur", "précipité", "précise", "précédent", "prédateur", "préfet", "préfixe", "préfère", "préféré", "prénom", "présent", "présenta", "présentateur", "présentent", "présentes", "préservatif", "président", "prétexte", "prévoit", "prête", "prêterez", "prêteur", "prêtre", "public", "puceron", "pugilat", "puits", "pull", "puy", "puzzle", "pylône", "pâté", "père", "péage", "péché", "pédalier", "pédiatre", "péloponnèse", "pépin", "périmètre", "périphérique", "périurbain", "pérou", "pétrole", "pêcheur", "pôle", "quadrilatère", "quadrillage", "quadrupède", "quai", "quart", "quartier", "quatorze", "que", "qui", "quinquennat", "quinze", "quinzième", "quitteront", "quiz", "quotient", "québec", "raccourci", "racisme", "racontent", "radar", "radeau", "radiateur", "radical", "radium", "rafraîchit", "ragoût", "rail", "raincy", "raisin", "raisonnement", "ramesséum", "ramoneur", "rana", "randonneur", "rang", "range", "rangent", "rapace", "rappelle", "rapport", "rapporteur", "rapprochement", "rat", "ratio", "rattrapons", "ravin", "rayon", "rebelle", "rebord", "recensement", "recevoir", "recherchent", "recoller", "reconnaître", "reconnut", "record", "rectangle", "recueil", "recyclage", "recyclant", "recycler", "redire", "refond", "reformuler", "refrain", "refroidir", "refroidissant", "refroidissement", "refroidit", "refuge", "regard", "regardant", "regarder", "registre", "regret", "rejet", "relais", "relatif", "relevant", "relever", "relief", "relieur", "relire", "remets", "remorqueur", "remplacement", "remplacer", "remplaçant", "remplissage", "remplit", "remède", "renard", "rendent", "rendez", "rendre", "renne", "renversement", "repas", "reportage", "reporter", "repos", "reprend", "reptile", "repère", "repérage", "requin", "respect", "responsable", "ressort", "reste", "retard", "retenait", "retenir", "retient", "retirai", "retour", "retourne", "retournement", "retrouve", "retrouver", "retrouveraient", "retrouverons", "revend", "revendre", "revenu", "rgpd", "rhin", "rhinocéros", "rhume", "rhône", "riche", "rideau", "ridicule", "rio", "ripeur", "rire", "risque", "rituel", "riz", "robinet", "robot", "roc", "rocher", "roi", "roman", "romancier", "romantisme", "romarin", "rond", "ronfle", "ronflement", "rongeur", "roquefort", "roseau", "rosier", "rouge", "rouleau", "routage", "routeur", "royaume", "ruban", "rubicon", "rubik", "rugby", "ruisseau", "russe", "rusé", "rwanda", "rythme", "règlement", "règne", "réalisateur", "réaliser", "réalisme", "réapparaître", "rébus", "récepteur", "réchauffement", "récif", "récipient", "récit", "récital", "récupère", "récupérer", "réel", "réfectoire", "réflexe", "réformateur", "réfrigérateur", "réfugié", "réfute", "référendum", "régal", "régime", "régisseur", "réhabilita", "réparateur", "répare", "répertoire", "républicain", "répétant", "répéter", "réquisitoire", "réseau", "réservoir", "résistant", "résultat", "résumé", "rétablissement", "rétablit", "rétroviseur", "réveil", "réveile", "réveille", "réveiller", "réécrire", "rêve", "rôle", "sable", "sablier", "sabre", "sac", "sache", "sachet", "sacre", "sacrifier", "sage", "sahara", "sahel", "sais", "saisir", "saisit", "saisonnier", "sait", "saladier", "salaire", "salon", "saluai", "salut", "salé", "samedi", "samouraï", "samu", "sanctuaire", "sandwich", "sang", "sanglier", "sanglot", "sans", "sapin", "sarcophage", "satellite", "saule", "saut", "sauteur", "sauve", "sauvetage", "sauveur", "savais", "savait", "savant", "savez", "savoir", "savon", "scandale", "scanner", "scaphandre", "sceau", "sceptre", "schéma", "scientifique", "scooter", "score", "scorpion", "scoutisme", "scrabble", "scribe", "scriptorium", "sculptant", "sculpteur", "scénario", "seau", "second", "secret", "secteur", "segment", "seigneur", "sel", "selfie", "sens", "sent", "sentier", "sentiment", "sentir", "septennat", "sera", "serait", "serf", "serment", "serpent", "serrait", "serrer", "serveur", "service", "serviteur", "seuil", "sexe", "sextant", "sien", "sifflet", "signal", "signale", "signe", "silence", "sillon", "simulateur", "singe", "singulier", "sinus", "sirop", "sismogramme", "sismographe", "sismomètre", "site", "situe", "siècle", "siège", "skateboard", "skatepark", "ski", "skipper", "slam", "slameur", "smartphone", "sms", "sneffels", "socialisme", "soda", "sodium", "soigner", "soigneur", "soin", "soir", "soit", "sol", "solaire", "soldat", "solde", "soleil", "solide", "solo", "solstice", "sommaire", "sommeil", "sommet", "son", "sonar", "sonnet", "sonneur", "sont", "sorcier", "sort", "sortilège", "souci", "soudan", "soudeur", "souffle", "soufflet", "souffleur", "souhait", "souligne", "soupçonnait", "sourire", "sous", "souvenir", "souverain", "soviétique", "spectacle", "spectre", "spermatozoïde", "sphinx", "spleen", "splendide", "sport", "sprint", "spécialiste", "squelette", "ssd", "stade", "stage", "stand", "stock", "stress", "stromboli", "studio", "style", "stylo", "stéthoscope", "subjonctif", "suc", "successeur", "succès", "sucre", "sucré", "sud", "sudoku", "suffixe", "suffrage", "suis", "suit", "suivaient", "suivit", "suivre", "sujet", "sultan", "super", "superbe", "superflu", "superlatif", "supermarché", "supplie", "supporter", "supprimer", "supprimes", "sur", "surf", "surnaturel", "surnom", "surnommait", "surréalisme", "surtourisme", "surveillant", "suspect", "suspense", "suzerain", "suçoir", "suédois", "symbole", "symétrique", "syndicat", "synonyme", "syrien", "système", "sèmerai", "séisme", "séjour", "sénat", "sénateur", "sénégal", "sépare", "tabac", "tableau", "tableur", "tablier", "tabouret", "talent", "talus", "tambour", "tangram", "tapage", "tapis", "tarn", "tarot", "tas", "taux", "taxi", "tchad", "technicien", "technopôle", "tee", "tel", "temple", "temps", "tennis", "terrain", "terri", "terrier", "territoire", "terrorisme", "tesson", "test", "teste", "texte", "textile", "tgv", "thermomètre", "thermostat", "thon", "thème", "thé", "théodolite", "théorème", "théâtre", "thêta", "tibre", "ticket", "tien", "tient", "tiers", "tigre", "tilleul", "timbre", "tir", "tirage", "tire", "tirent", "tirer", "tiret", "tireur", "tiroir", "tisserand", "tissu", "titanic", "titre", "toit", "tombeau", "ton", "tonneau", "tonnerre", "torchon", "tordre", "torpilleur", "torrent", "torturent", "total", "totalitarisme", "toucha", "toucher", "tourisme", "touriste", "tournage", "tournais", "tournesol", "tournevis", "tourniquet", "tournoi", "tout", "trac", "tracteur", "traducteur", "trafic", "train", "trait", "traitement", "traité", "trajet", "tramway", "transatlantique", "transfert", "transistor", "transmettre", "transport", "trapèze", "travail", "travaile", "travaillait", "travaille", "travailleur", "traversent", "traversera", "traîneau", "traître", "tremblement", "trempant", "trente", "treuil", "tri", "triangle", "triathlon", "tribunal", "tricot", "trie", "trimestre", "triomphe", "triton", "trois", "trombone", "trompeur", "tronc", "trop", "tropique", "trotoir", "trottoir", "trottoire", "trou", "troubadour", "trouble", "troupeau", "trouvait", "trouve", "trouvent", "trouverons", "troyen", "truc", "trébuchet", "tréma", "trépied", "tréport", "trésor", "trône", "tsar", "tsunami", "tuba", "tube", "tue", "tuer", "tunnel", "turc", "tuyau", "type", "typographe", "tyrannosaure", "télescope", "télécran", "télégramme", "télégraphe", "téléphone", "téléphérique", "téléthon", "télétravail", "téléverse", "téléverser", "témoignage", "témoin", "tétraèdre", "têtard", "ulysse", "une", "uno", "upsilon", "usage", "vaccin", "vagabond", "vainc", "vainqueur", "vaisseau", "val", "valet", "valide", "vaporetto", "variateur", "vase", "vassal", "vatican", "vaut", "veau", "venant", "vendeur", "vendômois", "venezuela", "venge", "venger", "vengeur", "vent", "ventilateur", "ventre", "ver", "verbe", "verdict", "verger", "vernis", "vernissage", "verras", "verre", "verrier", "vers", "versant", "verse", "vert", "vertige", "vertébré", "vestiaire", "veux", "viaduc", "vicomte", "vide", "vieil", "vieillard", "vieux", "vif", "vigilant", "vignoble", "viie", "vilain", "village", "vin", "vinaigre", "vingt", "violon", "virelangue", "virus", "visage", "visiteur", "vitrail", "vivant", "viêt", "vocabulaire", "voient", "voilier", "vois", "voisin", "vol", "volcan", "volcanologue", "volet", "voleur", "volt", "voltmètre", "volume", "voreux", "vote", "voudraient", "voulait", "vouloir", "vous", "voyage", "voyageur", "voyant", "voyons", "vrai", "végétal", "véhicule", "véliplanchiste", "vélo", "vélocipède", "vérin", "vésuve", "vétérinaire", "vœu", "wagon", "water", "watt", "web", "week", "western", "wiktionnaire", "xiiie", "xixe", "xvie", "xviie", "xviiie", "xxe", "xxie", "yangzi", "yaourt", "zoo", "zoom", "zéro", "âge", "âne", "écart", "échafaudage", "échange", "échappement", "échauffement", "échiquier", "écho", "éclair", "écolier", "écoquartier", "écorché", "écossais", "écran", "écrit", "écrivain", "écureuil", "éditeur", "égisthe", "égyptien", "élastique", "électron", "éleveur", "élus", "élève", "élément", "éléphant", "émail", "émetteur", "éminent", "épisode", "étage", "état", "éteint", "étranger", "étudie", "été", "éventail", "événement", "évêque", "être", "œil", "œuf"];

  const V = new Set(VERBES), F = new Set(FEM), M = new Set(MASC);
  const DET_M = new Set(['le', 'un', 'ce', 'cet', 'du', 'au', 'mon', 'ton', 'son', 'notre', 'votre', 'quel']);
  const DET_F = new Set(['la', 'une', 'cette', 'ma', 'ta', 'sa']);
  const DET_P = new Set(['les', 'des', 'ces', 'mes', 'tes', 'ses', 'nos', 'vos', 'leurs', 'aux', 'plusieurs', 'quelques', 'certains', 'certaines', 'deux', 'trois', 'quatre', 'cinq', 'six', 'dix', 'cent', 'mille', 'beaucoup', 'tous', 'toutes', 'nombreux', 'nombreuses']);
  const NON_VERBE = new Set(['le', 'la', 'les', "l'", 'un', 'une', 'des', 'de', "d'", 'du', 'au', 'aux', 'à', 'en', 'et', 'ou', 'qui', 'que', "qu'", 'dans', 'sur', 'par', 'pour', 'avec', 'sans', 'ce', 'cette', 'ces', 'son', 'sa', 'ses', 'leur', 'leurs', 'plus', 'très', 'tout', 'tous', 'toute', 'toutes', 'bien', 'même', 'autre', 'autres', 'premier', 'première', 'grand', 'grande', 'petit', 'petite', 'nouveau', 'nouvelle', 'vieux', 'ancien', 'ancienne', 'jeune', 'seul', 'seule', 'chaque', 'aussi', 'encore', 'souvent', 'toujours', 'jamais', 'contre', 'vers', 'chez', 'entre', 'après', 'avant', 'depuis', 'pendant', 'sous', 'selon', 'parmi', 'près', 'loin', 'dès', 'hors', 'malgré', 'grâce', 'face', 'lors', 'durant', 'comme', 'si', 'ni', 'mais', 'donc', 'or', 'car']);
  const CLIT = new Set(['ne', "n'", 'se', "s'", 'y', 'en', 'le', 'la', 'les', "l'", 'lui', 'leur', 'me', "m'", 'te', "t'", 'nous', 'vous']);
  const FEMMES = new Set(['Marie', 'Jeanne', 'Olympe', 'Simone', 'Louise', 'Catherine', 'Anne', 'Élisabeth', 'Elisabeth', 'Rosa', 'Malala', 'Frida', 'Ada', 'Hypatie', 'Cléopâtre', 'Aliénor', 'Joséphine', 'Colette', 'Marguerite', 'Sophie', 'Émilie', 'Emilie', 'Lucie', 'Rosalind', 'Hedy', 'Grace', 'Katherine', 'Valentina', 'Claudie', 'Hildegarde', 'Christine', 'Agrippine', 'Néfertiti', 'Hatchepsout', 'Lucy', 'Victoria', 'Mère', 'Madame', 'Mme', 'Sainte', 'Reine', 'Gisèle', 'Germaine', 'Lise', 'Irène', 'Dorothy', 'Mary', 'Jane', 'Charlotte', 'Camille', 'Berthe', 'Mary', 'Pauline', 'Suzanne', 'Ève', 'Eve', 'Amélie', 'Matilde', 'Mathilde', 'Blanche', 'Isabelle', 'Margaret', 'Florence', 'Harriet', 'Juliette', 'Gabrielle', 'Sidonie-Gabrielle', 'Agnès', 'Nathalie', 'Nadia', 'Greta', 'Rachel', 'Josephine', 'Wangari', 'Jocelyn', 'Barbara', 'Annie', 'Alice', 'Vera', 'Tereshkova', 'Laura', 'Kathryn', 'Sally', 'Mae', 'Françoise', 'Emma', 'Lou', 'Zoé', 'Léa', 'Chloé', 'Inès', 'Sarah', 'Julie', 'Clara', 'Manon', 'Nina', 'Lina', 'Mila', 'Jade', 'Rose', 'Alix', 'Aïcha', 'Fatou', 'Amina', 'Yasmine', 'Lila', 'Maya', 'Zélie', 'Gilda', 'Fanny', 'Perrine', 'Mélanie', 'Sylvie', 'Nadine', 'Martine', 'Odile', 'Héloïse', 'Madeleine', 'Thérèse', 'Bernadette', 'Mireille', 'Édith', 'Edith', 'Dalida', 'Barbara', 'Joan', 'Cendrillon', 'Blanche-Neige', 'Alice', 'Mafalda', 'Lucie', 'Fifi', 'Hermione', 'Matilda', 'Heidi', 'Pippi', 'Momo', /* 1er janv. 2027 : les héroïnes des mythes et des livres (« En quoi Daphné se transforme-t-elle ? ») */ 'Daphné', 'Antigone', 'Andromaque', 'Médée', 'Pénélope', 'Athéna', 'Vénus', 'Junon', 'Perséphone', 'Eurydice', 'Ariane', 'Psyché', 'Pandore', 'Hélène', 'Iphigénie', 'Phèdre', 'Bérénice', 'Électre', 'Cassandre', 'Circé', 'Calypso', 'Méduse', 'Niobé', 'Écho', 'Arachné', 'Shéhérazade', 'Esmeralda', 'Cosette', 'Fantine', 'Éponine', 'Zazie', 'Scout', 'Bécassine', 'Gervaise', 'Nana', 'Carmen', 'Juliet', 'Ophélie', 'Antoinette', 'Marie-Antoinette', 'Sémiramis', 'Didon', 'Lucrèce', 'Gorgone']);
  const sing = (w) => w.replace(/(x|s)$/, '');
  const genre = (w0) => {
    const w = w0.toLowerCase();
    for (const c of [w, sing(w), w.replace(/aux$/, 'al'), w.replace(/eaux$/, 'eau')]) { if (F.has(c)) return 'f'; if (M.has(c)) return 'm'; }
    return null;
  };
  /* v199 : un nom pluriel absent du lexique : on devine son genre par sa fin (naufragés, voyageurs → ils ; fusées, inventions → elles) */
  const genreFin = (w0) => {
    const w = w0.toLowerCase();
    if (/(ées|euses|rices|ettes|elles|tions|sions|ances|ences|ures|ités|iétés|ertés|ontés|ières|ines|ies|ades|udes|ises)$/.test(w)) return 'f';
    if (/(és|eurs|ants|ains|iens|ons|ats|iers|ards|aux|eaux|ismes|ages|ents)$/.test(w)) return 'm';
    return null;
  };
  const tok = (s) => (s.match(/[^\s'’]*['’]|[^\s]+/g) || []).map((t) => t.replace('’', "'"));
  const joint = (T) => T.reduce((a, t) => a + (a === '' || /'$/.test(a) ? '' : ' ') + t, '');
  const IRR = /^(vient|tient|devient|revient|prend|rend|vend|attend|entend|comprend|apprend|surprend|dépend|descend|répond|fond|perd|met|permet|admet|promet|remet|soumet|transmet|commet|peut|veut|vaut|faut|sait|fait|dit|lit|vit|suit|écrit|décrit|croit|voit|doit|reçoit|conçoit|boit|craint|peint|atteint|naît|connaît|paraît|apparaît|disparaît|reconnaît|plaît|fut|dut|put|sut|vécut|mourut|naquit|prit|mit|fit|conquit|construit|détruit|produit|conduit|traduit|réduit|meurt|sert|dort|sort|part|court)$/;
  const estVerbe = (w) => { const b = w.toLowerCase(); if ((b.length < 2 && b !== 'a') || NON_VERBE.has(b) || /^[A-ZÀ-Þ0-9]/.test(w)) return false; return V.has(b) || IRR.test(b) || /(aient|èrent|irent|urent)$/.test(b); };
  /* rend [pronom, sujet] ou null si on ne sait pas */
  /* v219 (31 déc. 2026, Stéphane : « essayons de pratiquement toutes les supprimer ») : un sujet avec une apposition entre
     virgules (« les Mayas, au Mexique, ») : le pronom se décide sur ce qui précède la première virgule. */
  function pronomDe(S) {
    const iv = S.findIndex((t) => /,$/.test(t));
    if (iv >= 0) { if (!/,$/.test(S[S.length - 1]) || iv === S.length - 1 && iv === 0) return null; const tete = S.slice(0, iv + 1); tete[iv] = tete[iv].replace(/,$/, ''); return iv === S.length - 1 ? pronomDe(tete) : pronomDe(tete); }
    return pronomDe0(S);
  }
  /* genre d'un nom singulier inconnu, par sa fin ; sinon masculin */
  const genreSing = (w0) => { const w = (w0 || '').toLowerCase(); return /(tion|sion|ure|ée|té|ance|ence|ette|elle|ille|ise|ade|ude|ière|ine|ie)$/.test(w) && !/^(génie|incendie|parapluie|lycée|musée|trophée|pied|été|comité|côté|traité|pâté)$/.test(w) ? 'f' : 'm'; };
  function pronomDe0(S) {
    if (!S.length || S.some((t) => /[,;:«»()]/.test(t)) || S.some((t) => /^(qui|que|qu'|dont|où|lorsqu'|quand|si|comme|et)$/i.test(t))) return null;
    if (S.length > 12) return null;
    const t0 = S[0], b0 = t0.toLowerCase();
    if (DET_M.has(b0)) { if (S.length < 2) return null; return 'il'; }
    if (/^(La|Le)$/.test(t0) && /^[A-ZÀ-Þ]/.test(S[1] || '') && !/^(France|Fontaine-de|Réunion|Manche|Seine|Loire|Terre|Lune|Marseillaise|Joconde)$/.test(S[1])) return /^(Fontaine|Bruyère|Rochefoucauld|Fayette|Boétie|Pérouse|Salle|Tour|Bruyère)$/.test(S[1]) ? 'il' : (t0 === 'La' ? 'elle' : 'il');   /* La Fontaine, La Bruyère : des hommes */
    if (DET_F.has(b0)) { if (S.length < 2) return null; return 'elle'; }
    if (b0 === "l'" || b0 === 'chaque') { if (!S[1]) return null; const g = genre(S[1]) || (/^[A-ZÀ-Þ][a-zà-ÿ]+e$/.test(S[1]) ? 'f' : null) || genreSing(S[1]); return g === 'f' ? 'elle' : 'il'; }
    if (/^(beaucoup|peu|plein|énormément|trop|combien)$/i.test(b0) && /^(de|d')$/i.test(S[1] || '') && S[2]) { const g = genreFin(S[2]) || genre(S[2]); return g === 'f' ? 'elles' : 'ils'; }
    if (b0 === 'toutes' || b0 === 'certaines') return 'elles';
    if (b0 === 'tous') return 'ils';
    if (DET_P.has(b0)) {
      if (S.length < 2) return null;
      /* le premier mot qui suit le déterminant (nom, ou adjectif accordé) */
      /* v199 : « des milliers de personnes » : c'est le nom après « de » qui décide ; « les tours » (de Chappe) : elles */
      if (/^(milliers|millions|centaines|dizaines|milliards)$/i.test(S[1] || '') && /^(de|d')$/i.test(S[2] || '') && S[3]) { const g = genre(S[3]) || genreFin(S[3]); return g === 'f' ? 'elles' : g === 'm' ? 'ils' : null; }
      if (/^tours$/i.test(S[1] || '')) return 'elles';
      for (let k = 1; k < Math.min(S.length, 4); k += 1) { const gf = /(tions|sions|ités|ées|ances|ences|ures)$/i.test(S[k]) ? 'f' : null; const g = gf || genre(S[k]); if (g) return g === 'f' ? 'elles' : 'ils'; if (/^(de|d'|du|des)$/i.test(S[k])) break; }
      { const g = genreFin(S[1]); if (g) return g === 'f' ? 'elles' : 'ils'; }
      return /^[A-ZÀ-Þ]/.test(S[1]) ? 'ils' : 'ils';   /* v219 : un pluriel inconnu (les Mayas, les Inuits) : ils */
    }
    if (/^[A-ZÀ-Þ]/.test(t0) && S.every((t) => /^[A-ZÀ-Þ]/.test(t) || /^(de|d'|du|des|la|le|von|van|da|di|ibn|ben|el|al|y|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII|XIV|XV|XVI|XVIII)$/.test(t))) {
      if (FEMMES.has(t0.replace(/-.*/, '')) || FEMMES.has(t0)) return 'elle';
      if (/^(France|Europe|Allemagne|Italie|Espagne|Angleterre|Chine|Inde|Afrique|Amérique|Asie|Russie|Grèce|Égypte|Gaule|Rome|Lune|Terre|Seine|Loire|Australie|Antarctique|Arctique|Belgique|Suisse|Autriche|Pologne|Turquie|Syrie|Mésopotamie|Bretagne|Normandie|Provence|Corse|Guyane|Martinique|Guadeloupe|Réunion|Méditerranée|Manche|Garonne|Sicile|Sardaigne|Crète|Athènes|Sparte|Venise|Florence|Byzance|Jérusalem|Mecque|Grande-Bretagne|Irlande|Écosse|Norvège|Suède|Finlande|Hongrie|Roumanie|Ukraine|Argentine|Bolivie|Colombie|Californie|Floride|Louisiane|Sibérie|Tunisie|Algérie|Libye|Éthiopie|Somalie|Arabie|Indonésie|Malaisie|Corée|Mongolie|Thaïlande)$/.test(t0)) return 'elle';   /* v219 : un lieu féminin */
      return 'il';
    }
    return null;
  }
  const inverse = (v, p) => `${v}-${/[ae]$/i.test(v) || /^(vainc|convainc)$/i.test(v) ? 't-' : ''}${p}`;
  /* … (QW) est-ce qu(e|') SUJET VERBE … ? */
  const RE = /(^|[\s>(,.!?…]|^\s*)((?:[^.!?…<>«»]*?\s)?)(est-ce qu(?:e |'))([^?<>«»]+?)(\s*\?)/g;
  return function inverseNoms(texte) {
    if (typeof texte !== 'string' || !/[Ee]st-ce qu/.test(texte)) return texte;
    return texte.replace(/(^|[.!?…»>]\s*|^)([^.!?…<>«»]*?)\b(Est-ce qu(?:e |')|est-ce qu(?:e |'))([^?<>«»]+?)(\s*\?)/g, (tout, bord, avant, ec, reste, fin, pos) => {
      const av = texte.slice(0, pos); if ((av.split('«').length - 1) > (av.split('»').length - 1)) return tout;
      if (/(^|\s)qu'$|\bQu'$|\bqu'$/.test(avant.trim()) || /(^|\s)(Qu|qu)'$/.test(avant)) {
        /* v219 : « Qu'est-ce que le corps fabrique ? » → « Que fabrique le corps ? » (inversion simple, la seule permise avec « que ») */
        const T0 = tok(reste.trim());
        if (!T0.length || /^(il|elle|on|ils|elles|je|tu|nous|vous|c'|ce|cela|ça|j')$/i.test(T0[0])) return tout;
        let k0 = -1;
        const i10 = /^(le|la|les|l'|un|une|des|ce|cet|cette|ces|son|sa|ses|leur|leurs|mon|ma|mes|notre|nos|votre|vos|chaque)$/i.test(T0[0] || '') ? 2 : 1;
        for (let i = i10; i < T0.length; i += 1) { if (CLIT.has(T0[i].toLowerCase())) continue; if (/^(le|la|les|l'|un|une|des|du|ce|cet|cette|ces|son|sa|ses|mon|ma|mes|leur|leurs|notre|nos|votre|vos|chaque|quel|quelle)$/i.test(T0[i - 1] || '') && !(i >= 2 && /^(le|la|les|l'|un|une|des|du|ce|cet|cette|ces|son|sa|ses|mon|ma|mes|leur|leurs|notre|nos|votre|vos|chaque|quel|quelle)$/i.test(T0[i - 2]))) continue; if (estVerbe(T0[i])) { k0 = i; break; } }
        if (k0 < 1) return tout;
        let j0 = k0; while (j0 > 0 && CLIT.has(T0[j0 - 1].toLowerCase())) j0 -= 1;
        if (T0.slice(j0, k0).some((c) => /^n'?e?$|^ne$|^n'$/i.test(c))) return tout;   /* une négation : on laisse */
        const S0 = T0.slice(0, j0); if (!S0.length || !pronomDe(S0)) return tout;
        if (/,$/.test(S0[S0.length - 1]) && T0.slice(j0, k0).some((c) => /^(le|la|les|l')$/i.test(c))) return tout;
        let fin0 = k0 + 1;
        const PASINF = /^(leur|notre|votre|autre|centre|lettre|nombre|ordre|livre|arbre|mètre|litre|père|mère|frère|hier|mer|fer|air|plaisir|désir|avenir|souvenir|entre|contre|outre|vers|sur|pour|par|sans|dans|cher|premier|dernier|entier|hiver)$/i;
        const ADV = /^(beaucoup|souvent|toujours|bien|mal|vite|aussi|encore|déjà|surtout|parfois|longtemps|jamais|enfin|ainsi)$/i;
        let q = fin0; while (T0[q] && ADV.test(T0[q])) q += 1;   /* « a aussi étudié » */
        if (/^(a|ont|avait|avaient|est|sont|était|étaient|aura|auront)$/i.test(T0[k0]) && T0[q] && /(é|és|ée|ées|i|is|it|u|us|ue|ues|te|tes|t),?$/i.test(T0[q]) && !PASINF.test(T0[q].replace(/,$/, ''))) fin0 = q + 1;
        if (T0[fin0] && !/,$/.test(T0[fin0 - 1]) && /(er|ir|re),?$/i.test(T0[fin0]) && !PASINF.test(T0[fin0].replace(/,$/, ''))) fin0 += 1;   /* « aimait montrer », « a fait rassembler » */
        while (T0[fin0] && ADV.test(T0[fin0])) fin0 += 1;
        const S0c = S0.slice(); S0c[S0c.length - 1] = S0c[S0c.length - 1].replace(/,$/, '');
        const groupe = joint(T0.slice(j0, k0 + 1).concat(T0.slice(k0 + 1, fin0).filter((x, i) => true))), R0 = T0.slice(fin0);
        const av0 = avant.replace(/(Qu|qu)'\s*$/, ''), Q = /Qu'\s*$/.test(avant) ? 'Qu' : 'qu';
        const que = /^[aeiouyàâäéèêëîïôöûüœ]/i.test(groupe) ? `${Q}'` : `${Q}e `;
        /* les adverbes sautés (beaucoup, souvent…) vont avec le verbe : « Que consomment beaucoup les centres de données ? » */
        const adv = T0.slice(k0 + 1, fin0).filter((x) => ADV.test(x));
        const verbes = T0.slice(j0, fin0).filter((x) => !adv.includes(x));
        let S0f = R0.length ? S0.slice() : S0c;
        if (/,$/.test(verbes[verbes.length - 1] || '')) { verbes[verbes.length - 1] = verbes[verbes.length - 1].replace(/,$/, ''); if (R0.length) S0f[S0f.length - 1] += ','; }
        return `${bord}${av0}${que}${joint([...verbes, ...adv])} ${joint([...S0f, ...R0])}${fin}`;
      }
      if (/\b(qu|Qu)$/.test(avant)) return tout;
      if (/^\s*(qui|Qui)\s*$/.test(avant)) return tout;
      const T = tok(reste.trim());
      if (/^(il|elle|on|ils|elles|je|tu|nous|vous|c'|ce|cela|ça|il y)$/i.test(T[0] || '')) return tout;   /* les pronoms : traités ailleurs */
      /* le verbe : le premier mot conjugué après au moins deux mots de sujet (ou un nom propre) */
      let k = -1;
      /* v219 : après un déterminant, le mot suivant est le nom, jamais le verbe (« le vote est secret ») */
      const i1 = /^(le|la|les|l'|un|une|des|ce|cet|cette|ces|son|sa|ses|leur|leurs|mon|ma|mes|notre|nos|votre|vos|chaque)$/i.test(T[0] || '') ? 2 : 1;
      for (let i = i1; i < T.length; i += 1) {
        if (CLIT.has(T[i].toLowerCase()) && !/^(le|la|les|l'|un|une|des|du|ce|cet|cette|ces|son|sa|ses|mon|ma|mes|leur|leurs|notre|nos|votre|vos|chaque|quel|quelle)$/i.test(T[i - 1] || '')) continue;
        if (/^(le|la|les|l'|un|une|des|du|ce|cet|cette|ces|son|sa|ses|mon|ma|mes|leur|leurs|notre|nos|votre|vos|chaque|quel|quelle)$/i.test(T[i - 1] || '') && !CLIT.has(T[i - 1].toLowerCase()) && !(i >= 2 && /^(le|la|les|l'|un|une|des|du|ce|cet|cette|ces|son|sa|ses|mon|ma|mes|leur|leurs|notre|nos|votre|vos|chaque|quel|quelle)$/i.test(T[i - 2]))) continue;   /* v219 : après un déterminant, c'est un nom (« d'une carte ») */
        if (estVerbe(T[i])) { k = i; break; }
        /* « les naufragés survivent » : après « les + nom », un mot en -ent est le verbe (sauf souvent, parent…) */
        if (i === 2 && DET_P.has(T[0].toLowerCase()) && /ent$/.test(T[i]) && !/^[A-ZÀ-Þ]/.test(T[i]) && !/ment$/i.test(T[i]) && !/^(souvent|parent|agent|accident|content|absent|présent|récent|différent|urgent|argent|vent|dent|cent|talent|serpent|torrent|patient|client|ensuite)$/i.test(T[i])) { k = i; break; }
      }
      if (k < 1) return tout;
      let j = k; while (j > 0 && CLIT.has(T[j - 1].toLowerCase())) j -= 1;
      const S = T.slice(0, j), C = T.slice(j, k), v = T[k], R = T.slice(k + 1);
      if (!S.length) return tout;
      if (/,$/.test(S[S.length - 1]) && C.some((c) => /^(le|la|les|l')$/i.test(c))) return tout;
      const p = pronomDe(S); if (!p) return tout;
      if (/(ils|elles)$/.test(p) && !/(nt)$/.test(v)) return tout;   /* l'accord ne colle pas : on laisse */
      if (/^(il|elle)$/.test(p) && /(nt)$/.test(v) && !/^(vient|tient|devient|revient|ment|sent|prend|rend|vend|attend|entend|comprend|apprend|surprend|dépend|descend|répond|fond|coud|perd|mord|tord|bat|met|permet|admet|promet|remet|soumet|transmet|peut|veut|vaut|faut|sait|fait|dit|lit|vit|suit|écrit|décrit|inscrit|prescrit|croit|voit|doit|reçoit|conçoit|aperçoit|boit|plaint|craint|peint|atteint|éteint|joint|rejoint|naît|connaît|paraît|apparaît|disparaît|reconnaît|plaît|est|fut|dut|put|sut|but|lut|vécut|mourut|naquit|prit|mit|fit|dit|vit|conquit|construit|détruit|produit|conduit|traduit|introduit|réduit|cuit|nuit|luit|fuit|rit|sourit|court|meurt|sert|dort|sort|part|ment|sent|ouvre|offre|souffre)$/.test(v.toLowerCase())) return tout;
      const sujet = joint(S);
      const sujetAff = (/^(Est)/.test(ec) || /^\s*$/.test(avant)) ? sujet.charAt(0).toUpperCase() + sujet.slice(1) : sujet;
      const avantOk = avant;
      const suite = joint([...C, inverse(v, p), ...R]);
      if (/^\s*$/.test(avant) && /^Est/.test(ec)) return `${bord}${sujetAff} ${suite}${fin}`;
      return `${bord}${avantOk}${sujet} ${suite}${fin}`;
    });
  };

  })();
  window.MNEMO_INVERSE_NOMS = inverseNoms;
  /* 31 déc. 2026 (Stéphane, O2031 : « la question est incompréhensible hors contexte ») : quelques énoncés écrits pour la suite
   d'un diaporama, réécrits à l'affichage pour se comprendre seuls (dans le super quiz). L'énoncé d'origine reste dans le
   programme : la question garde son numéro et tes réglages de l'atelier. */
const MNEMO_REFORMULE = {
  'Pourquoi est-ce que la règle 6 demande de réfléchir au sens ?':
    'Après « de », comme dans « des pots de confiture » ou « une salade de fruits », pourquoi faut-il réfléchir au sens pour accorder le nom ?',
  /* 31 déc. 2026 (Stéphane) : les questions de localisation d'une œuvre — « Dans quel musée peut-on voir… », avec l'auteur */
  "Dans quel musée est-ce qu'on peut voir <em>La rue Montorgueil</em>, de Monet ?":
    "Dans quel musée peut-on voir <em>La Rue Montorgueil</em>, de Claude Monet, aujourd'hui ?",
  "Dans quelle ville est-ce que <em>La Ville</em>, de Fernand Léger, est conservée ?":
    "Dans quelle ville peut-on voir <em>La Ville</em>, de Fernand Léger, aujourd'hui ?",
  "Dans quel musée est-ce qu'<em>Impression, soleil levant</em> est conservé ?":
    "Dans quel musée peut-on voir <em>Impression, soleil levant</em>, de Claude Monet, aujourd'hui ?",
  "Dans quelle ville est-ce qu'on peut voir Le Dénombrement de Bethléem, de Bruegel ?":
    "Dans quelle ville peut-on voir <em>Le Dénombrement de Bethléem</em>, de Pieter Bruegel l'Ancien, aujourd'hui ?",
  "Dans quel musée de Paris est-ce qu'on peut voir Les Raboteurs de parquet, de Caillebotte ?":
    "Dans quel musée de Paris peut-on voir <em>Les Raboteurs de parquet</em>, de Gustave Caillebotte, aujourd'hui ?",
  "Dans quel musée de Paris est-ce qu'on peut voir les grands tableaux des Nymphéas de Monet ?":
    "Dans quel musée de Paris peut-on voir les grands tableaux des <em>Nymphéas</em>, de Claude Monet, aujourd'hui ?",
  "Dans quel musée est-ce qu'on peut voir La Gare Saint-Lazare de Monet ?":
    "Dans quel musée peut-on voir <em>La Gare Saint-Lazare</em>, de Claude Monet, aujourd'hui ?",
  "Où est conservée L'Escarpolette de Fragonard ?":
    "Dans quelle ville peut-on voir <em>L'Escarpolette</em>, de Jean-Honoré Fragonard, aujourd'hui ?",
  "Où est conservé <em>L'Astronome</em> de Vermeer ?":
    "Dans quel musée peut-on voir <em>L'Astronome</em>, de Johannes Vermeer, aujourd'hui ?",
  "Où est conservée <em>La Forge</em> de Louis Le Nain ?":
    "Dans quel musée peut-on voir <em>La Forge</em>, de Louis Le Nain, aujourd'hui ?",
  "Où est-ce qu'on peut voir <em>La Ronde de nuit</em>, de Rembrandt ?":
    "Dans quelle ville peut-on voir <em>La Ronde de nuit</em>, de Rembrandt, aujourd'hui ?",
};
window.MNEMO_REFORMULE = MNEMO_REFORMULE;
function sansInversion(texte) {
  if (typeof texte === 'string') {
    const m = texte.match(/^(\s*<span class="mm-cours">[^<]*<\/span>)?\s*([\s\S]*?)\s*$/);
    if (m && MNEMO_REFORMULE[m[2]]) return (m[1] || '') + MNEMO_REFORMULE[m[2]];
  }
    try { texte = inverseNoms(texte); } catch (e) {}
    if (typeof texte === 'string' && /st-ce qu'(il|elle|on|ils|elles) /.test(texte)) texte = avecInversion(texte);
    if (typeof texte !== 'string' || texte.indexOf('?') < 0 || !/-(?:t-)?(?:il|elle|ils|elles|on|je|tu|nous|vous)(?![A-Za-zÀ-ÿ-])/.test(texte)) return texte;
    const L = 'A-Za-zÀ-ÖØ-öø-ÿœŒ';
    const re = new RegExp(`(^|[.!?…:;]\\s+|>\\s*)([^.!?…:;<>]*?)([${L}'’]+)-(?:t-)?(il|elle|ils|elles|on|je|tu|nous|vous)(?![${L}-])([^?]*?)(?=\\?)`, 'g');
    const CLIT = new Set(['ne', "n'", 'se', "s'", 'y', 'en', 'le', 'la', 'les', "l'", 'lui', 'leur', 'me', "m'", 'te', "t'", 'nous', 'vous']);
    const DET = new Set(['le', 'la', 'les', "l'", 'un', 'une', 'des', 'du', 'ce', 'cet', 'cette', 'ces', 'son', 'sa', 'ses', 'leur', 'leurs', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'notre', 'nos', 'votre', 'vos', 'chaque', 'tout', 'toute', 'tous', 'toutes', 'chacun', 'chacune', 'certains', 'certaines', 'plusieurs', 'cela', 'ceci', 'ça']);
    const PREP = new Set(['à', 'a', 'de', "d'", 'avec', 'par', 'pour', 'en', 'sur', 'dans', 'chez', 'contre', 'vers', 'depuis', "jusqu'", 'sous', 'entre', 'selon', 'parmi', 'pendant', 'après', 'avant', 'au', 'aux', 'du', 'des']);
    const QW1 = new Set(['pourquoi', 'comment', 'où', 'quand', 'qui', 'que', "qu'", 'quoi']);
    const QUEL = new Set(['quel', 'quelle', 'quels', 'quelles']);
    const LEQUEL = new Set(['lequel', 'laquelle', 'lesquels', 'lesquelles', 'auquel', 'auxquels', 'auxquelles', 'duquel']);
    const NPLIEN = new Set(['de', "d'", 'du', 'des', 'à', 'au', 'aux', 'en', 'et']);
    const elide = (mot) => /^[aeiouyàâäéèêëîïôöûüœ]/i.test(mot) || /^H[aeiouéè]/.test(mot);   /* « est-ce qu'Henri IV » */
    const tok = (s) => (s.match(/[^\s'’]*['’]|[^\s]+/g) || []).map((t) => t.replace('’', "'"));
    const joint = (T) => T.reduce((a, t) => a + (a === '' || /'$/.test(a) ? '' : ' ') + t, '');
    const bas = (t) => t.toLowerCase();
    const dansGuillemets = (pos) => { const av = texte.slice(0, pos); return (av.split('«').length - 1) > (av.split('»').length - 1); };
    /* un sujet qui contient des balises : « Le nombre <strong>217</strong> est-il divisible par 2 ? » */
    const DEB = 'Le|La|Les|Un|Une|Ce|Cet|Cette|Ces|Son|Sa|Ses|Leur|Leurs|Mon|Ma|Mes|Ton|Ta|Tes|Notre|Nos|Votre|Vos|Tout|Tous|Toute|Toutes|Chaque';
    const pre = new RegExp(`(^|[.!?…]\\s+)((?:(?:${DEB})\\s|L').*?<[^?]*?)\\s([${L}]+)-(?:t-)?(il|elle|ils|elles)(?![${L}-])(?=[^?]*\\?)`, 'g');
    texte = texte.replace(pre, (tout, bord, sujet, verbe, pron, pos) => {
      if (GARDE(verbe, pron)) return tout;
      if (dansGuillemets(pos) || /[.!?…«»]/.test(sujet.replace(/<[^>]*>/g, ''))) return tout;
      return `${bord}Est-ce ${/^[aeiouyàâäéèêëîïôöûüœ]/i.test(sujet) ? "qu'" : 'que '}${sujet.charAt(0).toLowerCase()}${sujet.slice(1)} ${verbe}`;
    });
    return texte.replace(re, (tout, bord, tete, verbe, pron, suite, pos) => {
      if (dansGuillemets(pos + bord.length + tete.length)) return tout;
      /* une phrase qui commencerait au milieu, juste après une balise (« La fraction <b>6</b> est-elle… ») : on ne la touche pas */
      if (/>/.test(bord) && /^[a-zà-ÿ]/.test((tete + verbe).trim()) && !/<br\s*\/?>\s*$|<\/?(p|li|div|h\d)[^>]*>\s*$/i.test(texte.slice(0, pos + bord.length))) return tout;
      if (/^(rendez|vis)$/i.test(verbe) || /\d/.test(verbe)) return tout;
      if (GARDE(verbe, pron)) return tout;   /* 28 déc. 2026 : est-il, est-elle, a-t-il, a-t-elle, a-t-on restent tels quels */
      const T = tok(tete + ' ' + verbe).filter(Boolean);
      let v = T.pop();
      const clit = [];
      while (T.length && CLIT.has(bas(T[T.length - 1]))) clit.unshift(T.pop());
      /* une incise avant la question : « Selon le texte, pourquoi … » */
      let prefixe = [];
      let prof = 0; const virg = T.map((t) => { prof += (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length; return /,$/.test(t) && prof <= 0; });
      const iv = virg.lastIndexOf(true);
      if (iv >= 0) { prefixe = T.splice(0, iv + 1); }
      while (T.length > 1 && /^(et|mais|alors|donc|puis|ensuite|enfin|or)$/i.test(T[0])) prefixe.push(T.shift());
      const debutPhrase = prefixe.length === 0;
      const majuscule = T.length ? /^[A-ZÀ-ÖØ-Þ0-9]/.test(T[0]) : /^[A-ZÀ-ÖØ-Þ]/.test(clit[0] || v);
      let qw = [], sujet = [];
      const t0 = T[0] ? bas(T[0]) : '';
      let i = 0;
      if (T.length) {
        /* « Avec quel… », « À partir de quel âge… », « Depuis combien de temps… » */
        const estQW = (t) => { const b = bas(t); return QW1.has(b) || QUEL.has(b) || LEQUEL.has(b) || b === 'combien'; };
        if (PREP.has(t0)) { for (let k = 1; k < Math.min(4, T.length); k++) if (estQW(T[k])) { i = k; break; } }
        const w = T[i] ? bas(T[i]) : '';
        if (QW1.has(w) || (LEQUEL.has(w) && !/^(de|d'|des)$/i.test(T[i + 1] || ''))) { qw = T.slice(0, i + 1); sujet = T.slice(i + 1); }
        else if (QUEL.has(w) || LEQUEL.has(w) || w === 'combien') {
          let j = i + 1;
          if (w === 'combien') { if (T[j] && /^(de|d')$/i.test(T[j])) j += 2; else j = i + 1; }
          else if (LEQUEL.has(w)) j = i + 1;
          else j = i + 2;
          while (j < T.length && !((DET.has(bas(T[j])) || /^[A-ZÀ-ÖØ-Þ]/.test(T[j]) || /^((celui|celle|ceux|celles)-(ci|là)|cela|ceci|chacun|chacune)$/i.test(T[j])) && !NPLIEN.has(bas(T[j - 1])) && !NPLIEN.has(bas(T[j]))) && !(T[j] === 'de' && T[j + 1] === 'Gaulle')) j++;
          qw = T.slice(0, Math.min(j, T.length)); sujet = T.slice(Math.min(j, T.length));
        } else if (/^(d'|des)$/.test(t0)) sujet = T;   /* « D'autres médias le disent-ils ? » */
        else if (PREP.has(t0) || /^(est|c')$/i.test(t0)) return tout;  /* tournure non reconnue : on laisse */
        else sujet = T;
      }
      /* ne pas casser les cas douteux */
      if (sujet.length && /^(je|tu|nous|vous)$/.test(pron)) return tout;
      if (sujet.length && qw.length === 0 && !/^(il|elle|ils|elles|on)$/.test(pron)) return tout;
      if (sujet.length && qw.length === 0 && sujet.some((t) => /^(pourquoi|comment|quand|combien|quel|quelle|quels|quelles|que|qui)$/i.test(t))) return tout;
      const sujetFinal = sujet.length ? sujet.slice() : [pron];
      if (sujet.length && qw.length === 0 && (DET.has(bas(sujetFinal[0])) || /^(d'|des)$/i.test(sujetFinal[0]))) sujetFinal[0] = bas(sujetFinal[0]);
      const vf = /^[A-ZÀ-ÖØ-Þ]/.test(v) && !T.length && !clit.length ? v.charAt(0).toLowerCase() + v.slice(1) : v;
      const clitF = clit.map((c, k) => (k === 0 && !T.length ? c.charAt(0).toLowerCase() + c.slice(1) : c));
      /* « Quelle heure est-il ? » → « Il est quelle heure ? » */
      if (qw.length >= 2 && !sujet.length && /^(est|sont)$/i.test(v) && QUEL.has(bas(qw[0])) && !clit.length) {
        const q = joint(qw); const p = pron.charAt(0).toUpperCase() + pron.slice(1);
        return `${bord}${tete.match(/^\s*/)[0]}${joint(prefixe)}${prefixe.length ? ' ' : ''}${debutPhrase ? p : pron} ${vf} ${q.charAt(0).toLowerCase() + q.slice(1)}${suite}`;
      }
      suite = suite.replace(new RegExp(`([${L}]+)-(?:t-)?${pron}(?=[\\s,])`, 'g'), '$1');
      const suiteMots = joint(sujetFinal) + ' ' + joint([...clitF, vf]);
      const ecq = (s) => (elide(s) ? "qu'" + s : 'que ' + s);
      let debut;
      if (qw.length) {
        const dernier = bas(qw[qw.length - 1]);
        /* « Que se passe-t-il ? » → « Qu'est-ce qui se passe ? » */
        if (qw.length === 1 && (dernier === 'que' || dernier === "qu'") && pron === 'il' && !sujet.length && (clit.some((c) => /^s/i.test(c)) || /^(reste|restait|resterait|arrive|arrivait|arrivera|manque|manquait|finit|finissait)$/.test(vf) || (/^(est|était|sera)$/.test(vf) && /^\s*arrivé/.test(suite)))) debut = `${/^Q/.test(qw[0]) ? 'Q' : 'q'}u'est-ce qui ${joint([...clitF, vf])}`;
        else if (qw.length === 1 && (dernier === 'que' || dernier === "qu'")) debut = `${/^Q/.test(qw[0]) ? 'Q' : 'q'}u'est-ce ${ecq(suiteMots)}`;
        else debut = `${joint(qw)} est-ce ${ecq(suiteMots)}`;
      } else debut = `${majuscule && debutPhrase ? 'E' : 'e'}st-ce ${ecq(suiteMots)}`;
      return `${bord}${tete.match(/^\s*/)[0]}${joint(prefixe)}${prefixe.length ? ' ' : ''}${debut}${suite}`;
    });
  }
  window.sansInversion = sansInversion;
  const queLaQuestion = (t) => {
    try {
    /* 1er janv. 2027 (Stéphane, G12 dans le super quiz : la voix disait « Dans quelle abbaye Lancelot a-t-il enseigné ? » et le
       tableau gardait « est-ce que ») : l'espace insécable écrite « &nbsp; » devant le « ? » contient un point-virgule, que la
       recherche de la dernière phrase prenait pour une fin de phrase ; la question n'était alors pas retournée au tableau. */
    if (typeof t === 'string') t = t.replace(/&nbsp;/g, '\u00a0');
    if (app !== 'textes') return sansInversion(t);
    if (!/\?\s*$/.test(t)) return t;   /* un extrait qui finit par une question : on n'y touche pas */
    /* MNEMOTEXTES : on ne transforme que ce qui vient après le dernier extrait (après le dernier » ou la dernière réplique) */
    const k = Math.max(...['»', '</blockquote>', '</p>'].map((m) => { const i = t.lastIndexOf(m); return i < 0 ? -1 : i + m.length; }));
    let tete = k >= 0 ? t.slice(0, k) : '', fin = k >= 0 ? t.slice(k) : t;
    /* et, dans ce qui reste, seulement la dernière phrase : la question elle-même */
    const d = fin.search(/[^.!?…:;]*\?\s*$/);
    if (d > 0) { tete += fin.slice(0, d); fin = fin.slice(d); }
    const sp = fin.match(/^\s*/)[0]; tete += sp; fin = fin.slice(sp.length);
    if (/—|\b[A-ZÉÈ]{3,}\.|\n/.test(fin)) return t;
    return tete + sansInversion(fin);
    } catch (e) { return t; }   /* au moindre doute, la question reste telle quelle */
  };
  window.sansInversionQuestion = (t) => queLaQuestion(t);
  /* 31 déc. 2026 (Stéphane, S3322 « Pour quel événement est-ce que la tour Eiffel a été construite ? ») : certaines questions
     (banques de questions, questions de cours tirées à part) ne passent pas par la liste du quiz. On retourne donc aussi
     l'énoncé au moment où il s'écrit au tableau. */
  const retourneAuTableau = () => {
    document.querySelectorAll('.mm-enonce').forEach((el) => {
      if (el.__inv === el.innerHTML || !/[Ee]st-ce qu|Quelle est la bonne écriture/.test(el.textContent)) { el.__inv = el.innerHTML; return; }
      try { const h = queLaQuestion(el.innerHTML); if (h && h !== el.innerHTML) el.innerHTML = h; } catch (e) {}
      el.__inv = el.innerHTML;
    });
  };
  new MutationObserver(() => { clearTimeout(retourneAuTableau.t); retourneAuTableau.t = setTimeout(retourneAuTableau, 30); }).observe(document.documentElement, { childList: true, subtree: true });
  /* 31 déc. 2026 (Stéphane : « sur la vie d'un homme ou d'une femme célèbre, n'oublie jamais de mettre au départ de la question
     le lieu et l'époque : la question est aussi un élément pédagogique pour mémoriser les lieux et les époques ») : LE CONTEXTE.
     contextes.js donne, pour chaque diaporama, le lieu et l'époque (« En Égypte, à Alexandrie, vers l'an 400. »). Il s'écrit
     au tableau au-dessus de chaque question qui nomme la personne ou l'œuvre, et la voix le lit avant la question. */
  const platC = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const VIDES_C = new Set(['les', 'des', 'une', 'pour', 'avec', 'dans', 'sur', 'par', 'leonard', 'jean', 'pierre', 'saint', 'sainte', 'madame', 'monsieur']);
  let CARTE_CTX = null;
  const carteCtx = () => {
    if (CARTE_CTX) return CARTE_CTX;
    const C = window.MNEMO_CONTEXTES && window.MNEMO_CONTEXTES[app]; let S; try { S = (0, eval)('SAVANTS'); } catch (e) { S = null; }
    if (!C || !Array.isArray(S)) return null;
    CARTE_CTX = new Map();
    S.forEach((sv) => {
      const c = sv && C[sv.id]; if (!c) return;
      const mots = platC(String(sv.nom || '').replace(/\(.*?\)/g, ' ') + ' ' + String(sv.nom || '').replace(/^.*\((.*)\).*$/, '$1')).split(' ').filter((m) => m.length >= 4 && !VIDES_C.has(m));
      (sv.questions || []).forEach((x) => {
        const q = x && (typeof x.q === 'string' ? x.q : Array.isArray(x) ? x[0] : ''); if (!q) return;
        const pq = ` ${platC(q)} `; if (!mots.some((m) => pq.includes(` ${m} `))) return;
        /* une question qui donne déjà son époque (« En 52 avant Jésus-Christ, … », « Au XVIIe siècle, … ») n'a pas besoin du contexte */
        /* ni une question qui demande le lieu ou l'époque, ni une question dont le contexte donnerait la réponse */
        if (/(^|\s)(o[uù]|quand)\s|en quelle ann[ée]e|vers quelle ann[ée]e|quel(le)?s? (si[eè]cle|[ée]poque|pays|ville|r[ée]gion|empire|royaume|continent|lieu|endroit)|de quel pays|d'o[uù] /i.test(q)) return;
        { const r = x && (typeof x.r === 'string' ? x.r : Array.isArray(x) ? String(x[1] || '') : ''); const pc = ` ${platC(c)} `; if (platC(r).split(' ').some((m) => m.length >= 4 && pc.includes(` ${m} `))) return; }
        if (/\b\d{3,4}\b|si[eè]cle|J[ée]sus-Christ|Antiquit[ée]|Moyen [AÂ]ge|Renaissance|Pr[ée]histoire|R[ée]volution|guerre mondiale|Grande Guerre|Lumi[eè]res|Occupation/i.test(q)) return;
        [q, (() => { try { return queLaQuestion(q); } catch (e) { return q; } })()].forEach((v) => { const k = platC(v); if (k.length >= 8) CARTE_CTX.set(k, c); });
      });
    });
    return CARTE_CTX;
  };
  window.MNEMO_CONTEXTE_DE = (t) => { const M = carteCtx(); return M ? M.get(platC(t)) || null : null; };
  /* 31 déc. 2026 (Stéphane, M373 Hypatie : « il faut tout intégrer dans la même phrase : En Égypte, à Alexandrie, vers l'an 400,
     qui a appris les mathématiques à Hypatie ? Et il faut que dans la correction, on reprenne ces éléments spatio-temporels ») :
     le contexte ouvre la question, dans la même phrase, et ouvre aussi la phrase de la correction */
  const MOTS_MIN = new Set(['qui', 'que', 'qu', 'quel', 'quelle', 'quels', 'quelles', 'quoi', 'comment', 'pourquoi', 'combien', 'quand', 'lequel', 'laquelle', 'lesquels', 'lesquelles', 'est', 'il', 'elle', 'ils', 'elles', 'on', 'son', 'sa', 'ses', 'leur', 'leurs', 'le', 'la', 'les', 'l', 'un', 'une', 'des', 'du', 'de', 'd', 'dans', 'avec', 'par', 'pour', 'sur', 'sous', 'chez', 'contre', 'grâce', 'a', 'à', 'au', 'aux', 'en', 'c', 'ce', 'cet', 'cette', 'ces', 'ça', 'cela', 'après', 'avant', 'pendant', 'parmi', 'selon', 'comme', 'enfant', 'jeune', 'vers', 'face', 'devant', 'oui', 'non', 'lorsqu', 'lorsque', 'quand']);
  const tete = (c) => String(c || '').trim().replace(/[.\s]+$/, '');
  const minus = (t) => { const m = String(t).match(/^(\s*)([\p{L}]+)/u); if (!m) return t; return MOTS_MIN.has(m[2].toLowerCase()) ? t.replace(/^(\s*)(\p{L})/u, (x, sp, l) => sp + l.toLowerCase()) : t; };
  const PHR = new Map();   /* phrase de la correction d'origine → phrase avec le contexte (pour la voix) */
  const premierTexte = (el) => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) }); return w.nextNode(); };
  const poseContexte = () => {
    const M = carteCtx(); if (!M || !M.size) return;
    document.querySelectorAll('.mm-enonce').forEach((el) => {
      if (el.querySelector('.mm-contexte')) return;
      const copie = el.cloneNode(true); copie.querySelectorAll('.mm-cours, .mnemo-ref').forEach((x) => x.remove());
      const c = M.get(platC(copie.innerHTML)); if (!c) return;
      const lab = el.querySelector(':scope > .mm-cours');
      const sp = document.createElement('span'); sp.className = 'mm-contexte'; sp.textContent = `${tete(c)}, `;
      if (lab) lab.after(sp); else el.prepend(sp);
      let n = sp.nextSibling; while (n && n.nodeType === 3 && !n.textContent.trim()) n = n.nextSibling;
      const t = n && (n.nodeType === 3 ? n : premierTexte(n)); if (t) t.textContent = minus(t.textContent);
      el.dataset.ctx = c;
    });
    /* la correction reprend le lieu et l'époque */
    document.querySelectorAll('.mm-explic-tableau .mnemo-phrase').forEach((ph) => {
      if (ph.dataset.ctx) return;
      const zone = ph.closest('#nat-sentence') || document; const en = zone.querySelector('.mm-enonce[data-ctx]'); if (!en) return;
      const c = en.dataset.ctx; const orig = ph.textContent.trim();
      ph.dataset.ctx = '1';
      const pc = platC(c).split(' ').filter((m) => m.length >= 4), po = ` ${platC(orig)} `;
      if (pc.some((m) => po.includes(` ${m} `))) return;   /* la phrase donne déjà le lieu ou l'époque */
      const t = premierTexte(ph); if (!t) return;
      t.textContent = minus(t.textContent);
      const sp = document.createElement('span'); sp.className = 'mm-contexte-r'; sp.textContent = `${tete(c)}, `;
      ph.prepend(sp);
      PHR.set(orig, ph.textContent.trim());
    });
  };
  { const st = document.createElement('style'); st.textContent = '.mm-contexte{display:inline;font-style:normal}'; (document.head || document.documentElement).appendChild(st); }
  new MutationObserver(() => { clearTimeout(poseContexte.t); poseContexte.t = setTimeout(poseContexte, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  window.MNEMO_DIT_CONTEXTE = (t) => {
    try {
      const M = carteCtx(); if (!M || !M.size || typeof t !== 'string') return t;
      PHR.forEach((v, k) => { if (t.includes(k) && !t.includes(v)) t = t.replace(k, v); });
      const p = platC(t);
      for (const [k, c] of M) { if (p === k || p.startsWith(`${k} `)) return p.startsWith(platC(c)) ? t : `${tete(c)}, ${minus(t.trimStart())}`; }
    } catch (e) {}
    return t;
  };

  if (ATELIER_MODE) return;
  const CHAMPS = ['enonce', 'voix', 'question', 'q'];
  /* 21 déc. 2026 (Stéphane) : un énoncé qu'il a réécrit dans l'atelier s'affiche exactement comme il l'a écrit */
  const plat = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const deLAtelier = (t) => { const A = window.MNEMO_TEXTES_ATELIER; if (!A || !A.size) return false; const p = ` ${plat(t)} `; for (const x of A) if (x && p.includes(` ${x} `)) return true; return false; };
  const nettoie = (q) => { if (q && typeof q === 'object') CHAMPS.forEach((c) => { if (typeof q[c] === 'string' && !deLAtelier(q[c])) q[c] = queLaQuestion(q[c]); }); return q; };
  const enrobe = (nom) => {
    try {
      const f0 = eval(nom); if (typeof f0 !== 'function' || f0.sansInversion) return;
      const g = function () { const r = f0.apply(this, arguments); if (Array.isArray(r)) r.forEach(nettoie); else nettoie(r); return r; };
      g.sansInversion = true; g.original = f0; window.__g = g; eval(`${nom} = window.__g`); delete window.__g;
    } catch (e) { /* l'appli n'a pas cette fonction : rien à faire */ }
  };
  if (app !== 'ortho') enrobe('fabriqueQuestions');
  enrobe('questionsQuiz');
})();

/* ============================================================
   v10 (17 déc. 2026, demande de Stéphane) : DES RANGÉES COMPLÈTES SUR LE PORTAIL.
   Les cases vont deux par deux. Quand un groupe de cases de bilan (Bilan, Quiz 1, Quiz 2…) en compte un nombre impair,
   la dernière prend toute la largeur : on n'a plus l'impression qu'il manque une case.
   (Pour les exercices, on ajoute plutôt une vraie case : un exercice ou un diaporama.)
   ============================================================ */
(function () {
  if (/[?&]atelier=1/.test(location.search)) return;
  const equilibre = (liste) => {
    let groupe = [];
    const ferme = () => {
      groupe.forEach((b) => { b.style.gridColumn = ''; });
      if (groupe.length % 2 === 1 && groupe.every((b) => b.classList.contains('bilan'))) groupe[groupe.length - 1].style.gridColumn = '1 / -1';
      groupe = [];
    };
    [...liste.children].forEach((el) => { if (el.matches('.home-etape, p, h3, h4')) ferme(); else groupe.push(el); });
    ferme();
  };
  const tout = () => document.querySelectorAll('[data-liste]').forEach(equilibre);
  const obs = new MutationObserver(() => { obs.disconnect(); tout(); go(); });
  const go = () => document.querySelectorAll('[data-liste]').forEach((l) => obs.observe(l, { childList: true }));
  tout(); go();
})();

/* ============================================================
   v12 (21 déc. 2026, demandes de Stéphane)
   1. LE SORCIER NE PARLE PLUS À CHAQUE QUESTION. Son dessin et sa bulle apparaissent toujours (« Formidable, Stéphane ! »),
      mais la voix ne les lit plus : on ne l'entend qu'au bilan, à la fin de la série. La voix lit toujours l'explication.
      Trop répétitive, elle faisait perdre le fil de la leçon, surtout aux grands.
   2. LA BULLE NE DONNE PLUS LA RÉPONSE (« C'est bien dans l'Arctique ! ») : c'est le tableau qui la donne, en phrase.
      Et les félicitations « pour le travail accompli » sont réservées au bilan de fin : plus au milieu des questions.
   3. AU TABLEAU, DES PHRASES RÉDIGÉES. Une question qui finit par « … » (« L'étalement urbain, c'est… ») est complétée dans
      la correction par la bonne réponse, en phrase (« L'étalement urbain, c'est l'extension des villes sur les campagnes
      autour. »), puis vient l'explication.
   4. LA VOIX : « 250 m » se dit « 250 mètres » (et non « monsieur ») ; « six sur dix » se dit « disse » ; la liaison après
      un nombre (« vingt ans », « trente-deux ans », « trois enfants ») ; « explorations » à la française ; « en Amérique »
      sans « n » en trop.
   ============================================================ */
(function () {
  if (/[?&]atelier=1/.test(location.search)) return;
  const app = (location.pathname.match(/\/(gram|ortho|maths|sciences|histogeo|textes)\//) || [])[1];
  if (!app) return;
  const ev = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };
  const remplace = (nom, f) => { try { window.__f = f; (0, eval)(`${nom} = window.__f`); delete window.__f; return true; } catch (e) { return false; } };

  /* 1. le sorcier muet pendant les questions */
  const sc = ev('showCharacter'), sp = ev('speak');
  if (typeof sc === 'function' && typeof sp === 'function' && !sc.__muet) {
    let muet = false;
    const sc2 = function () { muet = true; try { return sc.apply(this, arguments); } finally { muet = false; } };
    sc2.__muet = true;
    const sp2 = function (texte, prefer, style) { if (muet && style !== 'phrase') return undefined; return sp.apply(this, arguments); };
    sp2.__muet = true;
    remplace('showCharacter', sc2); remplace('speak', sp2);
  }
  /* 2. pas la réponse dans la bulle ; pas de « travail accompli » au milieu */
  const CH = ev('CHARACTERS');
  if (CH && typeof CH === 'object') Object.values(CH).forEach((c) => ['messages', 'perso', 'famille'].forEach((k) => {
    if (!Array.isArray(c[k])) return;
    const L = c[k].filter((m) => !/\{[rR]ep\}/.test(m));
    if (L.length) c[k].splice(0, c[k].length, ...L);
  }));
  const CQ = ev('COMPLIMENTS_QUIZ');
  if (Array.isArray(CQ)) CQ.splice(0, CQ.length, 'Bravo !', 'Très bien !', 'Exactement !');

  /* 3. la question qui finit par « … » : la correction commence par la phrase complète */
  const net = (t) => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const plat = (t) => net(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const ETIQUETTE = /^(Question de cours|Question de culture|Question culturelle|Question sur le bilan|Question sur le diaporama|Exercice|Question)\s+/i;
  const PETIT = /^(Le|La|Les|L'|L’|Un|Une|Des|Du|De|D'|D’|En|Au|Aux|À|Dans|Sur|Par|Pour|Avec|Il|Elle|Ils|Elles|On|Son|Sa|Ses|Leur|Leurs|Ce|Cet|Cette|Ces)(?=[\s'’])/;
  const MOTS_VIDES = new Set('les des une est que qui dans pour par avec sur aux son ses leur leurs elle ils sont ont cette ces pas plus tout comme mais'.split(' '));
  const motsDe = (t) => new Set(plat(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(' ').filter((w) => w.length > 2 && !MOTS_VIDES.has(w)));
  /* la première phrase de l'explication est une vraie phrase (au moins cinq mots) qui reprend au moins 60 % des mots de la phrase-réponse */
  function redit(phrase, explication) {
    const premiere = net(explication).split(/(?<=[.!?])\s/)[0] || '';
    if (premiere.split(' ').length < 5 || net(explication).length < net(phrase).length) return false;
    const a = motsDe(phrase), b = motsDe(premiere); if (!a.size) return false;
    let n = 0; a.forEach((w) => { if (b.has(w)) n += 1; });
    return n / a.size >= 0.6;
  }
  window.MNEMO_REDIT = redit;

  /* 22 déc. 2026 (Stéphane : « chaque réponse doit comprendre au moins deux phrases rédigées : la première avec l'élément de
     réponse en jaune, la deuxième avec une explication ») : LA PHRASE-RÉPONSE DES QUESTIONS FABRIQUÉES (calculs, conversions,
     figures, lectures). Quand l'explication tient en une seule phrase, une phrase-réponse qui reprend la question la précède. */
  const nbPhrases = (h) => net(h).split(/(?<=[.!?…])\s+(?=[\p{L}«"(0-9])/u).filter((x) => x.trim().length > 3).length;
  const maj1 = (x) => String(x).charAt(0).toUpperCase() + String(x).slice(1);
  function phraseGenerale(q, t) {
    try {
      if (!['maths', 'sciences', 'textes'].includes(app)) return q;
      if (q.__phrase) return q;
      const deuxOuPlus = nbPhrases(q.explication) >= 2;
      const rep = q.bonne ?? q.rep, ch = (q.choix || []).find((c) => String(c.v) === String(rep));
      let r = net(ch && ch.html ? ch.html : String(rep)).replace(/[.!]$/, '').trim();
      if (!r) return q;
      if (r === 'perimetre') r = 'le périmètre'; else if (r === 'aire') r = "l'aire";
      if (/^(Le|La|Les|L'|L’|Un|Une|Des)\b/.test(r)) r = r.charAt(0).toLowerCase() + r.slice(1);
      if (/^(Il|Elle|Ils|Elles|On|C'est) /.test(r)) { q.explication = `<span class="mnemo-phrase"><strong>${r}</strong>.</span> ${q.explication}`; q.__phrase = true; return q; }
      if (/^(En|Au|Aux|Du|Dans) /.test(r)) r = r.charAt(0).toLowerCase() + r.slice(1);
      const R = `<strong>${r}</strong>`, T = t.replace(/\s+/g, ' ').trim(), phr = T.split(/(?<=[.!?])\s+/);
      const der = ([...phr].reverse().find((x) => /\?/.test(x)) || phr[phr.length - 1]).replace(/^.*(?=\b(Quel|Quelle|Quels|Quelles|Combien|Comment|Que|Qu'|Où|Est-ce|Pourquoi|De quel|Par quel|Dans quelle)\b)/, '');
      const sansUnite = (x) => x.replace(/\s*\(en [^)]*\)/g, '').replace(/,\s*en [^,?]+$/, '').trim();
      const H = String(q.enonce || '').replace(/\s+/g, ' ');
      let m, p = null;
      if (/^(oui|non)$/i.test(r) && (m = /^Est-ce (?:que (?:c'est )?)?(un|une) (.+?) \?$/.exec(der))) p = /^oui/i.test(r) ? `<strong>Oui</strong>, c'est ${m[1]} ${m[2]}.` : `<strong>Non</strong>, ce n'est pas ${m[1]} ${m[2]}.`;
      else if (/^(Oui|Non)\b/i.test(r) && r.split(' ').length > 1) p = `<strong>${maj1(r)}</strong>.`;
      else if ((m = /Calcule\s*:\s*(.+?)\s*=\s*\?/.exec(H))) p = `${m[1].trim()} = ${R}.`;
      else if ((m = /Calcule\s+(.+?\s+de\s+.+?)\s*\.?\s*$/.exec(H)) && !/[?]/.test(T)) p = `${maj1(m[1].trim())}, c'est ${R}.`;
      else if ((m = /^Calcule ([A-Z]{2,3})\s*\.?$/.exec(der))) p = `${m[1]} mesure ${R}.`;
      else if ((m = /Quelle est la fréquence de (.+?), en pourcentage \?/.exec(T))) p = `La fréquence de ${m[1]} est de ${R}.`;
      else if (/Combien d'élèves ont été interrogés en tout/.test(T)) p = `En tout, ${R} élèves ont été interrogés.`;
      else if (/^Complète l'exposant/.test(T)) p = `L'exposant qui manque est ${R}.`;
      else if (/^Écris sous forme décimale/.test(T)) p = `Sous forme décimale, cela s'écrit ${R}.`;
      else if (/^Résous l'équation/.test(T)) p = / ou /.test(r) ? `Les solutions sont : ${R}.` : `La solution est ${/^x\s*=/.test(r) ? R : `x = ${R}`}.`;
      else if ((m = /Calcule l'\s?image de (\S+?)\s*:\s*(f\(.+?\))\s*=\s*\?/.exec(T))) p = `L'image de ${m[1]} est ${R} : ${m[2]} = ${r}.`;
      else if ((m = /antécédent de (\S+?)\s*\?/.exec(T))) p = `L'antécédent de ${m[1]} est ${R}.`;
      else if (/Quelle est la bonne unité \?$/.test(der)) p = `La bonne unité est ${R}.`;
      else if ((m = /^Combien est-ce qu'il y a de (.+?) \?$/.exec(der))) p = `Il y a ${R}.`;
      else if ((m = /^Combien d'\s?(.+?) a (.+?) \?$/.exec(der))) p = `${maj1(m[2])} a ${R} ${r === '1' ? m[1].replace(/s\b/g, '') : m[1]}.`;
      else if ((m = /^Combien mesure (.+?) \?$/.exec(der))) p = `${maj1(m[1])} mesure ${R}.`;
      else if ((m = /^Combien de (\S+) \?$/.exec(der))) p = `Il y a ${R} ${m[1]}.`;
      else if ((m = /^Combien de temps(?: \(en [^)]*\))? est-ce qu'il faut pour (.+?)(?: \(en [^)]*\))? \?$/.exec(der))) p = `Pour ${m[1]}, il faut ${R}.`;
      else if ((m = /^Combien de temps est-ce qu'(il|elle) met pour (.+?)(?: \(en [^)]*\))? \?$/.exec(der))) p = `${maj1(m[1])} met ${R} pour ${m[2]}.`;
      else if ((m = /^Quelle distance est-ce qu'(il|elle) parcourt(?: \(en [^)]*\))? \?$/.exec(der))) p = `${maj1(m[1])} parcourt ${R}.`;
      else if ((m = /^Quel(?:le)? est (sa|son) (.+?) \?$/.exec(der))) p = `${maj1(m[1])} ${sansUnite(m[2])} est de ${R}.`;
      else if (/De quel solide est-ce que l'architecte s'est inspiré \?$/.test(der)) p = `L'architecte s'est inspiré d'${R}.`;
      else if (/Que répond l'adversaire/.test(der)) p = `L'adversaire répond : ${R}.`;
      else if ((m = /^Quel instrument est-ce qu'il faut pour (.+?) \?$/.exec(der))) p = `Pour ${m[1]}, il faut ${R}.`;
      else if ((m = /^Comment s'appelle (.+?) \?$/.exec(der))) p = `${maj1(m[1])} s'appelle ${R}.`;
      else if (/^Quelle transformation /.test(der)) p = `Cette transformation est ${R}.`;
      else if ((m = /^Comment est-ce que (.+?) sont branchées \?$/.exec(der))) p = `${maj1(m[1])} sont branchées ${R}.`;
      else if ((m = /^Que vaut (\S+) à la fin de ce programme \?$/.exec(der))) p = `À la fin du programme, ${m[1]} vaut ${R}.`;
      else if (/^Par quel nombre est-ce qu'on multiplie un prix/.test(der)) p = `On multiplie le prix par ${R}.`;
      else if ((m = /^Quel(?:le)? est (l'|le |la )(.+?) \?$/.exec(der)) && /\(en |en pourcentage/.test(der)) p = `${maj1(m[1])}${sansUnite(m[2])} est de ${R}.`;
      if (p) {}
      else if ((m = /^Complète\s*:\s*(.+)$/.exec(T)) && m[1].includes('…')) p = `${m[1].replace('…', R)}.`;
      else if ((m = /^Écris (.+?) sous forme d'un nombre décimal\.?$/.exec(T)) || (m = /^Écris sous forme d'un nombre décimal\s*:\s*(.+)$/.exec(T))) p = `Sous forme d'un nombre décimal, cela s'écrit ${R}.`;
      else if ((m = /^Quel(?:le)? est la nature de (ce|cet|cette) (.+?) \?$/.exec(der))) p = `${maj1(m[1])} ${m[2]} est ${R}.`;
      else if ((m = /^Quel(?:le)? est (l'|le |la )(.+?) \?$/.exec(der))) p = `${maj1(m[1])}${m[2]} est ${R}.`;
      else if ((m = /^Comment sont (ces|ce|cette|cet) (.+?) \?$/.exec(der))) p = `${maj1(m[1])} ${m[2]} sont ${R}.`;
      else if (/^Combien paie chacun \?$/.test(der)) p = `Chacun paie ${R}.`;
      else if ((m = /^Combien est-ce qu'(il|elle) paie(?: en tout)? \?$/.exec(der))) p = `${maj1(m[1])} paie ${R}.`;
      else if ((m = /^Quelle distance est-ce qu'(il|elle) a parcourue en tout \?$/.exec(der))) p = `En tout, ${m[1]} a parcouru ${R}.`;
      else if (/Est-ce qu'il faut calculer l'\s?aire ou le périmètre \?$/.test(der)) p = `Il faut calculer ${R}.`;
      else if (/^Est-ce une situation de proportionnalité \?/.test(T)) p = /^oui/i.test(r) ? `<strong>Oui</strong>, c'est une situation de proportionnalité.` : `<strong>Non</strong>, ce n'est pas une situation de proportionnalité.`;
      else if (/Comment est-ce qu'elle s'appelle \?$/.test(der)) p = `Cette figure est ${R}.`;
      else if ((m = /^Combien d'\s?axes de symétrie a (.+?) \?$/.exec(der))) p = `${maj1(m[1])} a ${R} axe${r === '1' ? '' : 's'} de symétrie.`;
      if (deuxOuPlus) {
        /* l'explication est déjà développée : on n'ajoute la phrase-réponse que si on sait la rédiger, et si la première
           phrase de l'explication ne donne pas déjà la réponse */
        const prem = plat(net(q.explication).split(/(?<=[.!?])\s/)[0] || '');
        if (!p || /^(oui|non)$/i.test(r) && !/^<strong>(Oui|Non)<\/strong>,/.test(p) || ` ${prem} `.includes(` ${plat(r)} `)) return q;
      }
      if (!p) p = `La bonne réponse est ${/^[«"]/.test(r) ? R : `« ${R} »`}.`;
      /* l'explication ne fait que redire le calcul (« 89 − 3 = 86. ») : on la remplace par la façon de calculer */
      if (plat(q.explication) === plat(p.replace(/<[^>]+>/g, ''))) {
        const c = /^\s*(\d+)\s*([+−-])\s*(\d+)\s*$/.exec(net(String(q.enonce || '').replace(/^.*?:/, '').replace(/=\s*\?.*$/, '')));
        if (c) {
          const a = +c[1], b = +c[3], plus = c[2] === '+';
          q.explication = b <= 9 ? `On part de ${a} et on ${plus ? 'avance' : 'recule'} de ${b}, comme sur une file de nombres.`
            : `On ${plus ? 'ajoute' : 'enlève'} d'abord les dizaines, puis les unités.`;
        }
      }
      q.explication = `<span class="mnemo-phrase">${p}</span> ${q.explication}`;
      q.__phrase = true;
    } catch (e) {}
    return q;
  }
  function complete(q) {
    if (!q || typeof q !== 'object' || q.__phrase) return q;
    const e = typeof q.enonce === 'string' ? q.enonce : null, rep = q.bonne ?? q.rep;
    if (!e || rep == null || rep === '' || typeof q.explication !== 'string') return q;
    if (q.explication.includes('mnemo-phrase')) return q;   /* v13 : la phrase-réponse est déjà là (phrases.json) */
    let t = net(e).replace(ETIQUETTE, '');
    if (!/[\p{L}\s,'’]…\s*$|[\p{L},'’]\.\.\.\s*$/u.test(t)) return phraseGenerale(q, t);
    if (/[«»]/.test(t) || t.length > 160) return q;
    const stem = t.replace(/\s*(…|\.\.\.)\s*$/, '');
    if (!stem || /[.?!]\s/.test(stem)) return q;   /* plusieurs phrases : on ne s'y risque pas */
    let r = net(String(rep)).replace(/[.!]$/, '');
    if (PETIT.test(r)) r = r.charAt(0).toLowerCase() + r.slice(1);
    const deja = plat(q.explication), ps = plat(stem), pr = plat(r);
    if (deja.startsWith(ps) && deja.includes(pr)) return q;   /* l'explication est déjà la phrase complète */
    /* v14 (22 déc. 2026, Stéphane : « on a pratiquement deux fois la même explication ; il suffit de garder la plus développée ») :
       si la première phrase de l'explication redit déjà la même chose, on n'ajoute pas la phrase-réponse */
    if (redit(`${stem} ${r}`, q.explication)) return q;
    if (/(signifie|veut dire)$/.test(stem) && !/^(que|qu'|le|la|les|l'|un|une|des|du|de|d')\b/i.test(r)) r = `que ${r}`;
    const colle = /['’]$/.test(stem) ? '' : ' ';
    q.explication = `<span class="mnemo-phrase">${stem}${colle}<strong>${r}</strong>.</span> ${q.explication}`;
    q.__phrase = true;
    return q;
  }
  ['fabriqueQuestions', 'questionsQuiz'].forEach((nom) => {
    if (nom === 'fabriqueQuestions' && (app === 'ortho' || app === 'gram')) return;   /* les phrases à trous des exercices d'orthographe : non */
    const f0 = ev(nom); if (typeof f0 !== 'function' || f0.__phrase) return;
    const g = function () { const r = f0.apply(this, arguments); try { if (Array.isArray(r)) r.forEach(complete); else complete(r); } catch (e) {} return r; };
    g.__phrase = true; Object.keys(f0).forEach((k) => { g[k] = f0[k]; });
    remplace(nom, g);
  });
  /* 2 janv. 2027 (Stéphane : « évite les deux-points dans les explications ; souvent, quand il y a deux points, il n'y a pas
     de phrase rédigée ») : en orthographe, la plupart des explications viennent de phrases modèles. Plutôt que de les réécrire
     une par une, on remplace ici leurs deux-points par une vraie liaison : un point et une majuscule, ou une virgule quand ce
     qui suit est très court (« Masculin pluriel, arrivés. »). Les deux-points qui annoncent une citation « … » restent, et on
     ne touche jamais à ce qui est entre guillemets, ni aux balises. */
  function sansDeuxPoints(html) {
    if (typeof html !== 'string' || html.indexOf(':') < 0) return html;
    const morceaux = html.split(/(<[^>]*>|⟦[^⟧]*⟧)/);
    let prof = 0;
    for (let i = 0; i < morceaux.length; i += 2) {
      let t = morceaux[i]; if (!t) continue;
      let out = '';
      for (let j = 0; j < t.length; j += 1) {
        const ch = t[j];
        if (ch === '«') prof += 1; else if (ch === '»') prof = Math.max(0, prof - 1);
        if (ch === ':' && prof === 0 && /[\s\u00a0\u202f]$/.test(out) && /^[\s\u00a0\u202f]/.test(t.slice(j + 1))) {
          /* ce qui suit, dans ce morceau de texte puis dans les suivants (sans les balises) */
          let reste = t.slice(j + 1), k = i + 2; while (k < morceaux.length && reste.length < 200) { reste += morceaux[k] || ''; k += 2; }
          const suite = reste.replace(/^[\s\u00a0\u202f]+/, '');
          if (!suite || suite[0] === '«' || (/^\d/.test(suite) && /\d$/.test(out.replace(/[\s\u00a0\u202f]+$/, '')))) { out += ch; continue; }
          const avant = out.replace(/[\s\u00a0\u202f]+$/, '');
          const phrase = suite.split(/[.!?;]/)[0];
          const court = phrase.split(/\s+/).filter(Boolean).length <= 3;
          let s2 = t.slice(j + 1).replace(/^[\s\u00a0\u202f]+/, '');
          if (/Demande-toi$/.test(avant)) { out = `${avant.replace(/Demande-toi$/, 'Pose-toi la question')}. `; t = t.slice(0, j + 1) + (s2 ? s2[0].toUpperCase() + s2.slice(1) : s2); continue; }
          if (/(homophones|homonymes|synonymes|contraires)$/.test(avant)) { out = `${avant} sont `; t = t.slice(0, j + 1) + s2.replace(/^([A-ZÀ-Ý])/, (m) => m.toLowerCase()); continue; }
          if (/(même famille|même radical)$/.test(avant) && !/^dans\b/i.test(s2)) { out = `${avant}, `; t = t.slice(0, j + 1) + s2.replace(/^([A-ZÀ-Ý])(?=[a-zà-ÿ])/, (m) => m.toLowerCase()); continue; }
          if (/^(les siens|les siennes)\b/.test(s2)) { out = `${avant}, ce sont `; t = t.slice(0, j + 1) + s2; continue; }
          if (/^(le sien|la sienne)\b/.test(s2)) { out = `${avant}, c'est `; t = t.slice(0, j + 1) + s2; continue; }
          /* une énumération (« 4 saisons : le printemps, l'été… ») : une virgule, pas une phrase sans verbe */
          const enum_ = /^(le|la|l'|les|un|une|des|du|deux|trois|quatre|cinq)\b/i.test(s2) && /,/.test(phrase) && phrase.split(/,| et | puis /).every((m) => m.trim().split(/\s+/).length <= 3) && !/ (est|sont|a|ont|était|sera|peut|fait|font|il|elle|ils|elles|on|se|s'|n'|y)\b/.test(' ' + phrase);
          if (/(c'est|ce sont|sont|est)$/i.test(avant)) { out = `${avant} `; t = t.slice(0, j + 1) + s2; continue; }
          if (/(exemple|notamment)$/i.test(avant) || /^\d/.test(s2)) { out = `${avant}, `; t = t.slice(0, j + 1) + s2; continue; }
          if (court || enum_ || /^(le|la|l'|les) [a-zçé](?=[\s,.])/.test(s2) || /muette$/.test(avant)) { out = `${avant}, `; t = t.slice(0, j + 1) + s2; continue; }
          out = `${avant}. `;
          t = t.slice(0, j + 1) + (s2 ? s2[0].toUpperCase() + s2.slice(1) : s2);
          continue;
        }
        out += ch;
      }
      morceaux[i] = out;
    }
    return morceaux.join('');
  }
  window.MNEMO_SANS_DEUX_POINTS = sansDeuxPoints;
  if (app === 'ortho' || app === 'sciences') ['fabriqueQuestions', 'questionsQuiz'].forEach((nom) => {
    const f0 = ev(nom); if (typeof f0 !== 'function' || f0.__sdp) return;
    const fix = (q) => { if (q && typeof q === 'object' && typeof q.explication === 'string') q.explication = sansDeuxPoints(q.explication); };
    const g = function () { const r = f0.apply(this, arguments); try { if (Array.isArray(r)) r.forEach(fix); else fix(r); } catch (e) {} return r; };
    g.__sdp = true; g.__phrase = f0.__phrase; Object.keys(f0).forEach((k) => { g[k] = f0[k]; });
    remplace(nom, g);
  });
  const st = document.createElement('style');
  /* v24 (23 déc. 2026, Stéphane : « pas deux paragraphes séparés ; un alinéa au début ; le paragraphe justifié », dans toutes les applis) :
     la phrase-réponse et l'explication s'enchaînent dans un seul paragraphe, avec un retrait sur la première ligne et le texte justifié.
     Les images, leurs légendes et les tableaux gardent leur alignement (pas de retrait, centrés). */
  /* 31 déc. 2026 (Stéphane : « le bouton Madame Bovary est sur deux lignes ») : les boutons de réponse sont des boîtes flex ;
     un titre en italique y devenait une deuxième colonne. Ses mots rejoignent maintenant le reste de la phrase. */
  st.textContent = '.mnemo-phrase{display:inline}'
    + '.nature-button :is(em,i,strong,b,span.mnemo-titre){display:contents}'
    + '.mm-explic-tableau,.tx-explic{text-align:justify;text-indent:1.6em;hyphens:manual}'
    + '.mm-explic-tableau *,.tx-explic *{text-indent:0}'
    + '.mm-explic-tableau :is(figure,figcaption,.mnemo-images,.mnemo-cote,.mm-image-mot),.tx-explic :is(figure,figcaption,.mnemo-images){text-align:center}'
    + '.mm-explic-tableau table,.tx-explic table{text-align:left}'
    /* v26 (23 déc. 2026, Stéphane) : un titre d'œuvre en gras ET en italique (<strong><em>) restait blanc : il est en jaune, comme tout élément de réponse */
    + '.mm-explic-tableau strong em,.mm-explic-tableau em strong,.tx-explic strong em,.tx-explic em strong{color:#ffe066}'
    /* v26 : la question (celles qui portent l'étiquette « Question de cours / de culture… ») est justifiée, avec un alinéa, comme la
       correction ; et dès que la correction s'affiche, la question prend la même taille de caractères qu'elle */
    + '.mm-enonce:has(> .mm-cours){text-align:justify;text-indent:1.6em}'
    /* 2 janv. 2027 (Stéphane, H1673 sur téléphone : de grands trous entre les mots) : sur un écran étroit, le texte justifié
       laisse des blancs énormes (« conquête    et    la ») ; on aligne à gauche, avec coupure des mots si besoin */
    + '@media (max-width:699px){.mm-explic-tableau,.tx-explic,.mm-enonce:has(> .mm-cours),#nat-sentence .mm-enonce{text-align:left !important}}'
    + '.mm-enonce:has(> .mm-cours) *{text-indent:0}'
    /* v30 : l'étiquette est posée en « flottant » sur toute la largeur : la première ligne de la question est alors bien la
       première ligne du paragraphe, et l'alinéa s'y applique (avec une étiquette en bloc, le retrait tombait sur l'étiquette) */
    + '.mm-enonce:has(> .mm-cours){display:flow-root}'
    + '.mm-enonce:has(> .mm-cours) > .mm-cours{text-align:center;float:left;width:100%}'
    + '#nat-sentence:has(.mm-explic-tableau) .mm-enonce:has(> .mm-cours){font-size:clamp(1.05rem,1.7vw,1.45rem);line-height:1.55}'
    + '#nat-sentence:has(.mm-explic-tableau) .mm-enonce > .mm-cours{font-size:.72em}'
    /* v31 (23 déc. 2026, Stéphane) : la question en bleu ciel (celui du lien Wikimedia Commons), pour bien la distinguer
       de la réponse écrite à la craie ; l'étiquette « Question de cours » reste rose ; le jaune des mots importants reste jaune.
       Tant que la question est seule au tableau (pas encore de correction), elle est centrée en hauteur, sans grand vide dessous. */
    + '.mm-enonce{color:#8fd3ff}'
    + '.mm-enonce > .mm-cours{color:#ff9ec7}'
    + '@media (min-width:0px){.sentence-card:has(.mm-enonce > .mm-cours):not(:has(.mm-explic-tableau)):not(:has(.tx-explic)){justify-content:center}}'
    /* v32 (23 déc. 2026, Stéphane : « remonte Question de cours en haut ; seule la question reste centrée ») : tant que la question
       est seule, l'étiquette est accrochée en haut du tableau ; la question seule reste au milieu */
    + '@media (min-width:0px){.sentence-card:has(.mm-enonce > .mm-cours):not(:has(.mm-explic-tableau)):not(:has(.tx-explic)){position:relative}'
    + '.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)) .mm-enonce > .mm-cours{position:absolute;top:1.6rem;left:0;right:0;float:none;width:auto}'
    + '.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)) .mm-enonce:has(> .mm-cours){position:static}}'
    /* v33 (23 déc. 2026, Stéphane, sur tablette : « la question est presque pas visible ») : sur un écran plus étroit qu'un PC
       (tablette, téléphone), la question seule au tableau est écrite beaucoup plus gros ; l'étiquette garde sa petite taille */
    + '@media (max-width:899px){.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)) .mm-enonce:has(> .mm-cours){font-size:clamp(1.5rem,5vw,2.4rem);line-height:1.4}'
    + '.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)) .mm-enonce > .mm-cours{font-size:.55em}}'
    /* v34 (23 déc. 2026, Stéphane, sur tablette) : pour ne plus avoir à faire défiler la page une fois la correction affichée :
       la question reste bien lisible au-dessus de la correction, les images sont un peu plus petites, et sous le tableau
       les boutons de réponse sont moins larges, avec Maître Sablier (ou le personnage de l'appli) à leur droite */
    + '@media (max-width:899px){#nat-sentence:has(.mm-explic-tableau) .mm-enonce:has(> .mm-cours){font-size:1.5rem;line-height:1.4}'
    + '#nat-sentence .hg-doc img{max-height:19vh}#nat-sentence .mnemo-cote svg{max-height:19vh}#nat-sentence .mnemo-cote .hg-doc img{max-height:19vh}#nat-sentence .mnemo-cote{margin-top:4px !important}#nat-sentence .hg-doc{margin-top:4px}'
    + '.sentence-card:has(.mm-explic-tableau){padding-bottom:58px}#nat-sentence .mj-livre{max-width:min(640px,32vh)}}'
    + '#nat-sentence .hg-duo{display:contents}'
    + '@media (min-width:700px){#nat-sentence .hg-duo{display:flex !important;flex-direction:row;align-items:center;justify-content:center;gap:22px;width:100%;margin:8px 0 0}'
    + '#nat-sentence .hg-duo > .hg-lieu-correction{flex:1 1 0;min-width:0;max-width:44% !important;margin:0 !important}'
    + '#nat-sentence .hg-duo > .hg-lieu-correction svg{width:100% !important;height:auto !important;max-height:36vh !important}'
    + '#nat-sentence .hg-duo > .hg-jaquette{flex:1.35 1 0;min-width:0;max-width:56%;margin:0 !important}'
    + '#nat-sentence .hg-duo .mj-livre{max-width:100% !important;margin:0 auto !important}}'
    /* v35 (23 déc. 2026, Stéphane, sur smartphone : « la question est trop grande et ça se chevauche ») : sur un téléphone,
       l'étiquette reste au-dessus de la question (sans être accrochée en haut du tableau), la question est moins grosse et
       commence en haut du tableau ; après la réponse, elle a la taille de la correction */
    /* v46 (24 déc. 2026, Stéphane, sur smartphone : la jaquette du livre « se déforme complètement ») : un téléphone est trop étroit
       pour la quatrième de couverture, dont le résumé débordait et étirait tout le livre. Sur téléphone, on montre seulement la
       tranche et la couverture, en plus grand (le résumé est déjà dans la correction). */
    + '@media (max-width:559px){#nat-sentence .mj-livre{max-width:min(100%,300px) !important}#nat-sentence .mj-livre .mj-dos{display:none !important}'
    + '#nat-sentence .mj-livre .mj-face{width:84% !important}#nat-sentence .mj-livre .mj-tranche{width:12% !important}}'
    + '@media (max-width:559px){.sentence-card:has(.mm-enonce > .mm-cours){justify-content:flex-start !important;min-height:0 !important}'
    + '.sentence-card .mm-enonce > .mm-cours{position:static !important;float:left !important;width:100% !important}'
    + '.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)) .mm-enonce:has(> .mm-cours){font-size:1.3rem;line-height:1.4;margin-top:4px}'
    + '#nat-sentence:has(.mm-explic-tableau) .mm-enonce:has(> .mm-cours){font-size:1.2rem}}'
    /* v40 (23 déc. 2026, Stéphane, sur tablette) : quand la correction a une carte ET une image, le texte de la correction passe
       dans la colonne de gauche et la carte en face, à droite ; l'image, seule en dessous, peut alors être bien plus grande. */
    + '@media (min-width:560px) and (max-width:899px){#nat-sentence:has(.mm-explic-tableau):has(.mnemo-cote > .hg-lieu-correction){display:grid !important;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);column-gap:16px;align-items:center;align-content:start}'
    + '#nat-sentence:has(.mm-explic-tableau):has(.mnemo-cote > .hg-lieu-correction) > *{grid-column:1 / -1}'
    + '#nat-sentence:has(.mnemo-cote > .hg-lieu-correction) > .mm-explic-tableau{grid-column:1;grid-row:2}'
    + '#nat-sentence:has(.mm-explic-tableau) .mnemo-cote:has(> .hg-lieu-correction){display:contents !important}'
    + '#nat-sentence .mnemo-cote > .hg-lieu-correction{grid-column:2 !important;grid-row:2;align-self:center;max-width:100% !important;margin:8px 0 0 !important}'
    + '#nat-sentence .mnemo-cote > .hg-lieu-correction svg{width:100% !important;height:auto !important;max-height:22vh !important}'
    + '#nat-sentence .mnemo-cote:has(> .hg-lieu-correction) > :not(.hg-lieu-correction){grid-column:1 / -1 !important;max-width:100% !important;margin:6px auto 0 !important}'
    /* v44 (23 déc. 2026, Stéphane) : deux photos ou plus sous le texte se mettent côte à côte, au lieu de s'empiler */
    + '#nat-sentence .mnemo-cote:has(> .hg-lieu-correction):has(> :not(.hg-lieu-correction) ~ :not(.hg-lieu-correction)) > :not(.hg-lieu-correction){grid-column:auto / span 1 !important;align-self:start}'
    + '#nat-sentence .mnemo-cote:has(> .hg-lieu-correction) > :not(.hg-lieu-correction) img{max-height:23vh !important;max-width:100% !important;width:auto}}'
    /* v42 (23 déc. 2026, Stéphane : « si le texte est plus grand, remonter la carte jusqu'en haut, décaler vers la gauche la
       question ») : quand la page déborde encore, la carte occupe toute la hauteur à droite, à côté de la question ET du texte */
    + '@media (min-width:560px) and (max-width:899px){#nat-sentence.mm-carte-haute > .mm-enonce{grid-column:1 !important;grid-row:1}'
    + '#nat-sentence.mm-carte-haute .mnemo-cote > .hg-lieu-correction{grid-row:1 / span 2 !important}'
    + '#nat-sentence.mm-carte-haute .mnemo-cote > .hg-lieu-correction svg{max-height:26vh !important}#nat-sentence.mm-carte-haute .mm-enonce:has(> .mm-cours){font-size:1.25rem !important}}'
    /* v40 : une question courte, sur une seule ligne, est centrée ; plus longue, elle reste justifiée avec un alinéa (voir plus bas) */
    + '.mm-enonce.mm-une-ligne{text-align:center !important;text-indent:0 !important}'
    /* v39 (23 déc. 2026, Stéphane, sur tablette : la question avec une image « chevauche Question de culture ») : quand la
       question est longue ou suivie d'une image, le bloc centré remontait sous l'étiquette accrochée en haut. Le tableau garde
       maintenant toujours la place de l'étiquette au-dessus, et une question qui a une image est écrite un peu moins gros. */
    + '@media (min-width:560px){.sentence-card:has(.mm-enonce > .mm-cours):not(:has(.mm-explic-tableau)):not(:has(.tx-explic)){padding-top:70px !important}}'
    /* v48 (24 déc. 2026, Stéphane : « la même taille de caractère pour le titre, question de culture, et pour la question ») :
       tant que la question est seule au tableau (avant la réponse), l'étiquette « Question de culture / de cours » est écrite
       à la taille de la question (un peu moins en hauteur, parce qu'elle est en capitales espacées). Après la réponse, elle
       redevient petite, pour laisser la place à la correction. */
    + '@media (min-width:560px){.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)) .mm-enonce > .mm-cours{font-size:.8em !important;letter-spacing:.08em}'
    + '}'
    + '@media (min-width:560px) and (max-width:899px){.sentence-card:not(:has(.mm-explic-tableau)):not(:has(.tx-explic)):has(img, svg.mm-svg, .mj-livre, .mj-affiche) .mm-enonce:has(> .mm-cours){font-size:clamp(1.3rem,3.6vw,1.75rem)}}'
    /* v38 (23 déc. 2026, Stéphane : « la bande est trop étroite pour la présentation des films… l'élargir à la dimension d'un
       écran ») : sur tablette et téléphone, l'affiche Mneméducation d'un film se met en largeur, comme un écran de cinéma :
       l'image à gauche, le titre et le résumé à droite, la pellicule de chaque côté */
    /* v47 (24 déc. 2026, Stéphane : « la présentation du film sur la bande, c'est trop étroit… élargir la bande aux dimensions de
       l'écran ») : l'affiche couchée (image à gauche, titre et résumé à droite) sert maintenant aussi sur ordinateur, en plus grand ;
       et le résumé au dos des livres est justifié. */
    + '#nat-sentence .mj-dos .mj-resume{text-align:justify;-webkit-hyphens:auto;hyphens:auto}'
    + '@media (min-width:0px){#nat-sentence .mj-affiche{max-width:min(640px,100%) !important;width:100%;zoom:1}'
    + '#nat-sentence .mj-affiche .mj-cadre{display:grid;grid-template-columns:38% 1fr;grid-template-rows:auto auto 1fr auto;column-gap:4px}'
    + '#nat-sentence .mj-affiche .mj-image{grid-column:1;grid-row:1 / span 4;aspect-ratio:auto;min-height:100%}'
    + '#nat-sentence .mj-affiche .mj-image::after{background:linear-gradient(to right,rgba(0,0,0,0) 55%,rgba(22,22,22,.9))}'
    + '#nat-sentence .mj-affiche .mj-haut{font-size:.5rem;letter-spacing:.2em}'
    + '#nat-sentence .mj-affiche .mj-titre{grid-column:2;margin:12px 0 0;font-size:1.25rem;text-align:left;padding:0 10px}'
    + '#nat-sentence .mj-affiche .mj-real{grid-column:2;text-align:left;padding:0 10px;margin:6px 0 6px;font-size:.62rem;letter-spacing:.14em}'
    + '#nat-sentence .mj-affiche .mj-syno{grid-column:2;font-size:.78rem;line-height:1.4;padding:0 10px 6px;margin:0}'
    + '#nat-sentence .mj-affiche .mj-bas{grid-column:2;padding:6px 10px 8px}}'
    + '@media (min-width:900px){#nat-sentence .mj-affiche{max-width:min(900px,100%) !important}'
    + '#nat-sentence .mj-affiche .mj-titre{font-size:1.9rem !important;margin-top:20px !important;padding:0 18px !important}'
    + '#nat-sentence .mj-affiche .mj-real{font-size:.8rem !important;padding:0 18px !important;margin:10px 0 12px !important}'
    + '#nat-sentence .mj-affiche .mj-syno{font-size:1.05rem !important;line-height:1.5 !important;padding:0 18px 12px !important}'
    + '#nat-sentence .mj-affiche .mj-bas{padding:8px 18px 12px !important}#nat-sentence .mj-affiche .mj-haut{font-size:.62rem !important}}'
    + '@media (min-width:560px) and (max-width:899px){.answer-card:has(> .character-stage){display:grid;grid-template-columns:minmax(0,1fr) minmax(150px,34%);column-gap:18px;align-items:start}'
    + '.answer-card:has(> .character-stage) > *{grid-column:1}'
    + '.answer-card > .character-stage{grid-column:2 !important;grid-row:1 / span 6;margin:0 !important;align-self:start}'
    + '.answer-card .character-stage svg,.answer-card .character-stage .character{height:min(170px,19vh) !important;width:auto}'
    + '.sentence-card{min-height:46vh !important}.answer-card .nature-button{padding-top:9px;padding-bottom:9px;min-height:0}.answer-card .nature-buttons{gap:7px}.answer-card .verdict-row{margin-top:8px}.answer-card .character-stage .bubble{font-size:.9rem}.answer-card:has(> .character-stage){padding-top:14px;padding-bottom:12px}.answer-card h2{margin-bottom:10px}}';
  document.head.appendChild(st);
  /* v41 (23 déc. 2026, Stéphane : « la taille de l'image centrale doit être déterminée par le fait que toute la page occupe
     l'écran de la tablette ») : sur tablette et téléphone, une fois la correction affichée, la photo de la correction
     grandit ou rétrécit pour que la page remplisse exactement l'écran (entre un minimum et la moitié de l'écran). */
  (function () {
    let enCours = false;
    const ajuste = () => {
      if (enCours) return; enCours = true;
      try {
        const z = document.getElementById('nat-sentence');
        if (z && !z.querySelector('.mm-explic-tableau')) { z.classList.remove('mm-carte-haute'); delete z.dataset.pasHaute; delete z.dataset.tropAvant; }
        if (!z || window.innerWidth >= 900 || !z.querySelector('.mm-explic-tableau')) return;
        const imgs = [...z.querySelectorAll('figure.hg-doc img, .mm-figure:not(.hg-lieu-correction) img')].filter((i) => i.offsetParent && !i.closest('.hg-jaquette, .mj-bloc'));
        if (!imgs.length || imgs.some((i) => !i.complete)) return;
        const haut = Math.max(...imgs.map((i) => i.getBoundingClientRect().height));
        if (!haut) return;
        /* la hauteur réelle du contenu (la page n'est jamais plus courte que l'écran, il faut donc mesurer le bas du jeu) */
        const fin = document.querySelector('#natures-panel') || document.querySelector('.main-content') || document.body;
        const trop = Math.round(fin.getBoundingClientRect().bottom + window.scrollY + 14 - window.innerHeight);
        /* 1er janv. 2027 (Stéphane, capture sur téléphone : l'image de la correction était minuscule) : sur téléphone, jamais moins
           de trois dixièmes de l'écran ; on fait défiler pour voir les réponses */
        const mini = window.innerWidth < 560 ? window.innerHeight * 0.3 : Math.min(140, window.innerHeight * 0.16), maxi = window.innerHeight * (window.innerWidth >= 560 ? 0.5 : 0.4);
        const h = Math.max(mini, Math.min(maxi, haut - trop - 4));
        if (Math.abs(h - haut) > 3) imgs.forEach((i) => { i.style.setProperty('max-height', `${Math.round(h)}px`, 'important'); i.style.setProperty('max-width', '100%', 'important'); i.style.setProperty('width', 'auto', 'important'); });
        /* v42 : la photo est déjà à sa taille minimale et la page déborde encore : la carte remonte à côté de la question */
        if (h <= mini + 1 && trop > 0 && window.innerWidth >= 560 && z.querySelector('.mnemo-cote > .hg-lieu-correction') && !z.classList.contains('mm-carte-haute') && !z.dataset.pasHaute) {
          z.dataset.tropAvant = String(trop - (haut - h)); z.classList.add('mm-carte-haute'); setTimeout(ajuste, 80);
        } else if (z.classList.contains('mm-carte-haute') && h <= mini + 1 && (trop - (haut - h)) > Number(z.dataset.tropAvant || 1e9)) {
          z.classList.remove('mm-carte-haute'); z.dataset.pasHaute = '1';   /* ça n'aidait pas : on revient à la disposition normale */
        }
      } catch (e) {} finally { enCours = false; }
    };
    let t = null; const bientot = () => { clearTimeout(t); t = setTimeout(ajuste, 120); setTimeout(ajuste, 600); setTimeout(ajuste, 1500); };
    try { new MutationObserver(bientot).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
    document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') bientot(); }, true);
    window.addEventListener('resize', () => { document.querySelectorAll('#nat-sentence img').forEach((i) => { i.style.removeProperty('max-height'); }); bientot(); });
  })();
  /* v40 : une question d'une seule ligne est centrée (classe mm-une-ligne), sinon justifiée */
  (function () {
    const mesure = () => {
      document.querySelectorAll('.mm-enonce').forEach((e) => {
        if (!e.querySelector(':scope > .mm-cours')) return;
        e.classList.remove('mm-une-ligne');
        const lh = parseFloat(getComputedStyle(e).lineHeight) || parseFloat(getComputedStyle(e).fontSize) * 1.45;
        const r = document.createRange();
        const lignes = new Set(); [...e.childNodes].forEach((n) => { if (n.nodeType === 1 && n.classList.contains('mm-cours')) return; try { r.selectNodeContents(n); } catch (x) { return; } [...r.getClientRects()].forEach((q) => { if (q.height > 2) lignes.add(Math.round(q.top / (lh * 0.6))); }); });
        if (lignes.size <= 1) e.classList.add('mm-une-ligne');
      });
    };
    let t = null; const plus_tard = () => { clearTimeout(t); t = setTimeout(mesure, 60); };
    try { new MutationObserver(plus_tard).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) {}
    window.addEventListener('resize', plus_tard);
  })();

  /* 4. la voix */
  const PC = ev('PRON_COMMUNE');
  if (PC && typeof PC === 'object') {
    delete PC['en amérique'];   /* « en nAmérique » : la voix disait « en n Amérique » */
    PC.exploration = 'explorassion';   /* « explorations » était lu à l'anglaise */
  }
  const UNITES = { km: ['kilomètre', 'kilomètres'], m: ['mètre', 'mètres'], cm: ['centimètre', 'centimètres'], mm: ['millimètre', 'millimètres'],
    kg: ['kilogramme', 'kilogrammes'], g: ['gramme', 'grammes'], mg: ['milligramme', 'milligrammes'], t: ['tonne', 'tonnes'],
    L: ['litre', 'litres'], l: ['litre', 'litres'], cl: ['centilitre', 'centilitres'], mL: ['millilitre', 'millilitres'], ml: ['millilitre', 'millilitres'],
    ha: ['hectare', 'hectares'], 'km²': ['kilomètre carré', 'kilomètres carrés'], 'm²': ['mètre carré', 'mètres carrés'], 'cm²': ['centimètre carré', 'centimètres carrés'],
    'm³': ['mètre cube', 'mètres cubes'], 'cm³': ['centimètre cube', 'centimètres cubes'], '°C': ['degré', 'degrés'], 'km/h': ['kilomètre heure', 'kilomètres heure'] };
  const reUnite = new RegExp(`(\\d(?:[\\d\\s\\u00a0\\u202f]*\\d)?(?:,\\d+)?)[\\s\\u00a0\\u202f]?(${Object.keys(UNITES).sort((a, b) => b.length - a.length).map((u) => u.replace(/[/]/g, '\\/')).join('|')})(?![\\p{L}\\p{N}²³])`, 'gu');
  /* la consonne de liaison après un nombre écrit en chiffres : vingt‿ans, trois‿enfants, cent‿ans */
  function liaison(n) {
    const u = n % 10, d = n % 100;
    if (n >= 1000 && n % 1000 === 0) return '';
    if (d === 0) { const c = Math.floor(n / 100) % 10; return c === 1 ? 't' : c > 1 ? 'z' : ''; }
    if (d === 20) return 't';
    if (d === 80) return 'z';
    if ([10, 70, 90].includes(d)) return 'z';
    if ([11, 12, 13, 14, 15, 16, 71, 72, 73, 74, 75, 76, 91, 92, 93, 94, 95, 96].includes(d)) return '';
    if (u === 1 && d !== 81) return 'n';
    if (d === 81) return 'n';
    if (u === 2 || u === 3 || u === 6) return 'z';
    if (u === 7 || u === 8) return 't';
    return '';
  }
  const PAS_NOM = new Set(['et', 'ou', 'où', 'à', 'a', 'au', 'aux', 'en', 'est', 'il', 'ils', 'elle', 'elles', 'on', 'avec', 'avant', 'après', 'environ', 'entre', 'ainsi', 'ici', 'alors', 'aussi', 'encore', 'un', 'une', 'y', 'inclus', 'ont', 'était', 'étaient', 'avait', 'avaient', 'auprès', 'au-dessus', 'au-delà', 'ensuite', 'enfin', 'exactement', 'on', 'or', 'est-ce', 'apparaît', 'à', 'image', 'images']);
  function enLettres(n) {
    const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
    const D = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
    const moins100 = (x) => {
      if (x < 20) return U[x];
      const d = Math.floor(x / 10), u = x % 10;
      if (d === 7 || d === 9) { const b = d === 7 ? 'soixante' : 'quatre-vingt'; return b + (x % 20 === 11 && d === 7 ? '-et-onze' : '-' + U[x - (d === 7 ? 60 : 80)]); }
      if (d === 8) return u ? 'quatre-vingt-' + U[u] : 'quatre-vingts';
      return D[d] + (u === 0 ? '' : u === 1 ? '-et-un' : '-' + U[u]);
    };
    const moins1000 = (x) => {
      const c = Math.floor(x / 100), r = x % 100;
      const tc = c === 0 ? '' : c === 1 ? 'cent' : U[c] + (r ? ' cent' : ' cents');
      return [tc, r ? moins100(r) : ''].filter(Boolean).join(' ') || 'zéro';
    };
    if (n < 1000) return moins1000(n);
    const m = Math.floor(n / 1000), r = n % 1000;
    return (m === 1 ? 'mille' : moins1000(m).replace(/cents$/, 'cent') + ' mille') + (r ? ' ' + moins1000(r) : '');
  }
  function prePrononciation(t) {
    let out = String(t || '');
    /* 23 déc. 2026 (Stéphane, sur tablette : « la voix prononce très mal 17e siècle ») : les siècles en chiffres romains
       (« XVIIe siècle », « XVe et XVIe siècles », « Ier siècle ») et les rois (« Louis XIV ») sont écrits en toutes lettres,
       dans toutes les applis : la voix Google des tablettes ne sait pas les lire. */
    try {
      const ROM = { I: 1, V: 5, X: 10, L: 50, C: 100, M: 1000 };
      const rom = (r) => { let n = 0; for (let i = 0; i < r.length; i += 1) { const v = ROM[r[i]], w = ROM[r[i + 1]] || 0; n += v < w ? -v : v; } return n; };
      const ordi = (n, fem) => {
        if (n === 1) return fem ? 'première' : 'premier';
        if (n === 2) return 'deuxième';
        let m = enLettres(n);
        if (n % 10 === 1 && n !== 11 && n !== 71 && n !== 91) return m + 'ième';
        return m.replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv').replace(/e$/, '').replace(/s$/, '') + 'ième';
      };
      out = out.replace(/\b((?:[IVXLC]+(?:er|re|e|ème)\s*(?:et|ou|au|à|,|-|–)\s*)*[IVXLC]+(?:er|re|e|ème))(?=\s+(?:siècles?|millénaires?|République|Empire|Reich|croisade|dynastie|arrondissement|congrès|concile)\b)/g,
        (g) => g.replace(/\s*[-–]\s*/g, ' au ').replace(/\b([IVXLC]+)(er|re|e|ème)\b/g, (m, r, suf) => ordi(rom(r), suf === 're')));
      out = out.replace(/\b(\p{Lu}[\p{L}-]+) Ier\b/gu, '$1 premier').replace(/\b(\p{Lu}[\p{L}-]+) Ire\b/gu, '$1 première');
      out = out.replace(/\b(Louis|Charles|Henri|François|Philippe|Jean|Napoléon|Ramsès|Thoutmôsis|Aménophis|Édouard|Elizabeth|Élisabeth|Victor-Emmanuel|Guillaume|Pie|Jean-Paul|Benoît|Grégoire|Innocent|Léon|Urbain|Clément|Boniface|Alexandre|Frédéric|Pierre|Catherine|Nicolas|Richard|George|Georges|Jacques|Alphonse|Ferdinand|Isabelle|Rodolphe|Otton|Lothaire|Pépin|Hugues|Robert|Sixte|Jules|Paul|Constantin|Michel|Basile|Mehmed|Soliman|Sélim|Toutânkhamon|Séthi|Hatshepsout|Amenhotep|Ptolémée|Cléopâtre)\s+([IVX]{1,5})\b(?![\p{L}])/gu, (m, nom, r) => `${nom} ${enLettres(rom(r))}`);
    } catch (e) {}
    /* 31 déc. 2026 (Stéphane, H195 : la voix dit « cent nonante » pour 190) : certaines voix (Belgique, Suisse) disent
       septante et nonante. Les nombres où l'on entend 70 ou 90 sont écrits en toutes lettres, à la française. */
    try {
      const a7090 = (n) => { const t = n % 100, k = Math.floor(n / 1000) % 100; return (t >= 70 && t < 80) || t >= 90 || (n >= 1000 && ((k >= 70 && k < 80) || k >= 90)); };
      out = out.replace(/(?<![\p{L}\p{N},.\u00a0\u202f])(\d{1,3}(?:[\u00a0\u202f ]\d{3})+|\d{1,6})(?![\p{N}]|[,.]\d)/gu, (m, nb) => { const n = Number(nb.replace(/[\s\u00a0\u202f]/g, '')); return Number.isFinite(n) && n <= 999999 && a7090(n) ? enLettres(n) : m; });
    } catch (e) {}
    /* 31 déc. 2026 (Stéphane, M511) : les vitesses et les signes d'opération se lisent en toutes lettres */
    out = out.replace(/(\d)\s*km\s*\/\s*h\b/g, '$1 kilomètres par heure').replace(/(\d)\s*m\s*\/\s*s\b/g, '$1 mètres par seconde').replace(/\bkm\s*\/\s*h\b/g, 'kilomètres par heure')
      .replace(/\s÷\s/g, ' divisé par ').replace(/\s×\s/g, ' fois ');
    /* unités : « 250 m » → « 250 mètres » (le singulier pour 0, 1 et les nombres à virgule plus petits que 2) */
    out = out.replace(reUnite, (m, nb, u) => { const v = Number(nb.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.')); const L = UNITES[u]; return `${nb} ${v < 2 ? L[0] : L[1]}`; });
    /* 22 déc. 2026 (Stéphane) : l'atelier de prononciation a « Brueghel » (avec un h) ; le texte écrit souvent « Bruegel »,
       sans h, que la table ne reconnaissait pas : la voix disait un g doux. Les deux orthographes se disent « Breuguel ». */
    out = out.replace(/(?<![\p{L}])Brue?gh?el(?![\p{L}])/gu, 'Breuguel');
    /* « six sur dix », « un sur six » : en fin de groupe, dix et six se disent « disse », « sisse » */
    out = out.replace(/(?<![\p{L}])(sur|parmi)\s+(dix|six|10|6)(?![\p{L}\p{N},.])/giu, (m, p, n) => `${p} ${/^(dix|10)$/i.test(n) ? 'disse' : 'sisse'}`);
    /* 22 déc. 2026 (Stéphane : « deux ans » lu sans liaison) : LA LIAISON APRÈS UN NOMBRE, en lettres ou en chiffres.
       Le nombre est écrit en lettres et sa dernière syllabe est collée au mot qui suit, avec la consonne de liaison :
       « deux ans » → « deuzan », « 3 enfants » → « troizenfants », « 32 ans » → « trente-deuzan », « six ans » → « sizan ».
       Les années (1789 ans n'existe pas : un nombre à 4 chiffres sans espace) ne sont pas touchées. */
    out = out.replace(/(?<![\p{L}\p{N},.\u00a0\u202f'’-])((?:\d{1,3}(?:[\u00a0\u202f ]\d{3})+|\d{1,3})|(?:[\p{L}]+-)*(?:un|deux|trois|cinq|six|sept|huit|neuf|dix|vingt|cent|cents))[ \u00a0]((?:h?)[aeiouyéèêâîôûœ][\p{L}'’-]*)/giu, (m, nb, mot) => {
      const w = mot.toLowerCase();
      if (PAS_NOM.has(w)) return m;
      /* 2 janv. 2027 (Stéphane, H917 : « Ramsès II a-t-il » lu « Ramsès douze ») : pas de liaison collée devant un verbe */
      if (/^(a|à|est|était|avait|ont|eut|fut|a-t-\p{L}+|est-\p{L}+)$/u.test(w)) return m;
      if (/^h/i.test(w) && !/^(heure|heures|habitant|habitants|homme|hommes|hectare|hectares|hôpital|hôpitaux|hiver|hivers|hélice|hélices|herbe|herbes|histoire|histoires|horloge|horloges)$/i.test(w)) return m;   /* h aspiré : pas de liaison */
      let lettres = nb;
      if (/\d/.test(nb)) {
        const n = Number(nb.replace(/[\s\u00a0\u202f]/g, ''));
        if (!Number.isFinite(n) || n > 999999) return m;
        if (n >= 1000 && !/^(ans|années|euros|habitants|hommes|heures|élèves|enfants|hectares|espèces|habitants|exemplaires|ouvriers|esclaves|îles|étoiles|avions|arbres)$/i.test(w)) return m;
        lettres = enLettres(n);
      } else if (/^(un|vingt|cent|neuf)$/i.test(nb) === false && !/^(deux|trois|cinq|six|sept|huit|dix|cents)$/i.test(nb.split('-').pop())) return m;
      const parts = lettres.split(/([ -])/); const der = parts.pop().toLowerCase();
      const COLLE = { deux: 'deuz', trois: 'troiz', six: 'siz', sept: 'sèt', huit: 'huit', dix: 'diz', vingt: 'vint', cent: 'sent', cents: 'senz', vingts: 'vinz', un: (/\d/.test(nb) ? 'unn' : null), neuf: (/^(ans|heures|hommes)$/.test(w) ? 'neuv' : 'neuf') };
      /* v114 (24 déc. 2026, Stéphane : « cinq heures » lu comme le verbe anglais « to sink ») : le q de « cinq » s'entend toujours,
         la liaison se fait donc toute seule ; on laisse le mot écrit normalement (« 5 heures » → « cinq heures »). */
      if (der === 'cinq') return parts.join('') + (/\d/.test(nb) ? der : nb.split('-').pop()) + ' ' + mot;
      const c = COLLE[der];
      if (!c) return m;
      const mot2 = (w === 'ans' ? 'an' : mot.replace(/^h/i, ''));
      return parts.join('') + c + mot2;
    });
    /* v50 (25 déc. 2026, Stéphane : « premiers humains », la liaison n'est pas faite avec le z) : LA LIAISON APRÈS UN ADJECTIF AU PLURIEL
       placé devant le nom. Comme pour les nombres, on écrit ce qu'on entend, en collant la liaison au mot qui suit :
       « premiers humains » → « premiézumains », « grands hommes » → « granzommes », « nouveaux outils » → « nouvozoutils ».
       Devant un h, seulement quand il est muet (homme, humain, habitant, histoire…) ; jamais devant un h aspiré (héros, haut…). */
    /* 1er janv. 2027 (Stéphane, H1960 : « grandes écoles » lu « grandzécoles », mal dit) : quand l'adjectif se termine par une
       consonne qu'on entend (grande, petite, autre…), on garde le mot entier et on met la liaison au début du nom, séparée
       par un espace : « grande zécoles », « petite zenfants », « autre zidées ». La voix lit alors le mot normalement. */
    {
      const ADJ = { premiers: 'premié', premières: 'première ', derniers: 'dernié', dernières: 'dernière ', grands: 'gran', grandes: 'grande ', petits: 'peti', petites: 'petite ',
        nouveaux: 'nouvo', nouvelles: 'nouvelle ', beaux: 'bo', belles: 'belle ', vieux: 'vieu', vieilles: 'vieille ', gros: 'gro', grosses: 'grosse ', mauvais: 'mauvè', mauvaises: 'mauvè ',
        autres: 'autre ', plusieurs: 'plusieur', nombreux: 'nombreu', nombreuses: 'nombreu ', quels: 'kèl', quelles: 'quelle ', anciennes: 'ancienne ', longues: 'longue ', hauts: 'ô', hautes: 'haute ',
        vrais: 'vrè', vraies: 'vrè', seuls: 'seul', seules: 'seule ', mêmes: 'même ', jeunes: 'jeune ', riches: 'riche ', pauvres: 'pauvre ', immenses: 'immense ', différents: 'différen', différentes: 'différente ' };
      const H_MUET = /^h(umain|omme|abitant|eure|istoire|iver|erbe|ôpital|ommage|onneur|uile|umaniste|éritier|ôtel|abitude|ectare|ébreu|ellène|ellénistique|orizon|ymne)/i;
      out = out.replace(/(?<![\p{L}'’-])(premiers|premières|derniers|dernières|grands|grandes|petits|petites|nouveaux|nouvelles|beaux|belles|vieux|vieilles|gros|grosses|mauvais|mauvaises|autres|plusieurs|nombreux|nombreuses|quels|quelles|anciennes|longues|hauts|hautes|vrais|vraies|seuls|seules|mêmes|jeunes|riches|pauvres|immenses|différents|différentes)[ \u00a0]((?:h)?[aeiouyéèêâîôûœAEIOUYÉÈÊÂÎÔÛŒ][\p{L}'’-]*)/gu, (m, adj, mot) => {
        if (/^h/i.test(mot) && !H_MUET.test(mot)) return m;
        if (PAS_NOM.has(mot.toLowerCase())) return m;
        const r = ADJ[adj.toLowerCase()]; if (!r) return m;
        const c = adj[0] === adj[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
        { const m2 = mot.replace(/^h/i, ''); return `${c}z${m2.charAt(0).toLowerCase()}${m2.slice(1)}`; }
      });
    }
    /* 2 janv. 2027 (Stéphane, M584 : « à égale distance des extrémités », la liaison n'est pas faite) : après les déterminants
       au pluriel (des, les, ces, ses, mes, tes, aux), on écrit la liaison au début du mot qui suit, comme pour les adjectifs :
       « des extrémités » → « des zextrémités ». Devant un h, seulement quand il est muet. */
    {
      const H_MUET2 = /^h(umain|omme|abitant|eure|istoire|iver|erbe|ôpital|ommage|onneur|uile|éritier|ôtel|abitude|ectare|orizon|ymne|uître|ypothèse|ippopotame)/i;
      out = out.replace(/(?<![\p{L}'’-])(des|les|ces|ses|mes|tes|aux|Des|Les|Ces|Ses|Mes|Tes|Aux) ((?:h?)[aeiouyàâäéèêëîïôöùûüœæAEIOUYÀÂÉÈÊÎÔŒÆ][\p{L}'’-]*)/gu, (m, det, mot) => {
        if (/^h/i.test(mot) && !H_MUET2.test(mot)) return m;
        if (/^(un|une|onze|onzième|oui|ouistiti|yaourt|yoga|yeti|yéti)$/i.test(mot)) return m;
        { const m2 = mot.replace(/^h/i, ''); return `${det} z${m2.charAt(0).toLowerCase()}${m2.slice(1)}`; }   /* « les zArdennes » était lu « les zèd-ardennes » : la majuscule après le z fait épeler la lettre */
      });
    }
    return out;
  }
  const fp = ev('fixPronunciation');
  if (typeof fp === 'function' && !fp.__pre) {
    const fp2 = function (texte, voix) {
      let t = texte; try { t = prePrononciation(texte); } catch (e) {}
      /* v25 (23 déc. 2026, Stéphane) : « qu'elle ne l'est » était lu « ne l'este » (l'est, le point cardinal) : on écrit « lè ».
         Et la liaison après « on » devant une voyelle (« on a appelé », « on avait », « on ouvre ») n'était pas faite : on écrit
         « on n'a appelé », qui se prononce exactement comme « on‿a appelé ». Pas devant un h (h aspiré : « on hisse »). */
      try {
        t = String(t).replace(/(?<![\p{L}])(ne|n['’]) ?l['’]est(?![\p{L}])/giu, (m, ne) => `${/^n['’]$/i.test(ne) ? ne : ne + ' '}lè`)
          .replace(/(?<![\p{L}\p{N}-])([Oo]n) (?=[aeiouyàâéèêëîïôöùûüœAEIOUYÀÂÉÈÊÎÔŒ])/gu, "$1 n'");
        /* v28 (23 déc. 2026, Stéphane : « impossible de régler Hawkins dans l'atelier ») : quelques mots réglés ici, AVANT la table de
           l'atelier, pour qu'aucune écriture publiée ne puisse les défaire. */
        const FORCES = { hawkins: 'Hôkinnze' };   /* v29 : « Hôkinns » était lu « Hôkin » (in nasal) par Hortense : « inne » se dit sans nasale */
        /* v38 (23 déc. 2026, Stéphane : sur tablette, « Hawkins est encore très mal prononcé ») : l'écriture « Hôkinnze » a été
           trouvée pour Hortense, la voix de Windows ; la voix Google des tablettes et téléphones Android la lit de travers. Elle sait
           lire elle-même les noms anglais : on ne lui change donc rien. */
        if (/Windows/i.test(navigator.userAgent || '')) t = t.replace(/(?<![\p{L}\p{N}])(hawkins)(?![\p{L}\p{N}])/giu, (m) => FORCES[m.toLowerCase()] || m);
        /* v27 (23 déc. 2026, Stéphane) : « tous » pronom se dit « touss » (« ils ont presque tous disparu », « bonjour à tous ») ;
           devant un déterminant ou un nombre (« tous les jours », « tous ces élèves », « tous deux »), il reste muet. */
        t = t.replace(/(?<![\p{L}\p{N}'’-])(tous|Tous|TOUS)(?![\p{L}\p{N}'’-])(?!\s+(?:les|ces|mes|tes|ses|nos|vos|leurs|ceux|celles|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|vingt|trente|cent|mille|\d)(?![\p{L}]))/gu, (m) => m + 's');
        /* v27 : les mots d'origine grecque ou espagnole en -os font entendre le s (« les Taïnos », « Délos », « Carlos », « le démos ») :
           tout nom propre en -os (avec une majuscule), et quelques mots savants ; mais pas les mots français où le s est muet
           (gros, dos, repos, propos, héros, chaos…) ni les pluriels des noms en -o (vélos, photos…), qui s'écrivent en minuscules. */
        const OS_MUET = new Set(['gros', 'dos', 'repos', 'propos', 'clos', 'enclos', 'éclos', 'héros', 'os', 'nos', 'vos', 'chaos', 'tournedos', 'dispos', 'campos', 'los']);
        const OS_SAVANTS = new Set(['démos', 'logos', 'ethos', 'pathos', 'cosmos', 'kosmos', 'kouros', 'thanatos', 'éros', 'chronos', 'rhinocéros', 'albatros', 'mérinos', 'tacos', 'nachos', 'pathos', 'lotos', 'bios', 'topos']);
        t = t.replace(/(?<![\p{L}\p{N}'’-])(\p{L}{2,}os)(?![\p{L}\p{N}'’-])/gu, (m) => {
          const b = m.toLowerCase();
          if (OS_MUET.has(b)) return m;
          if (OS_SAVANTS.has(b) || (/^\p{Lu}\p{Ll}/u.test(m))) return m + 's';
          return m;
        });
      } catch (e) {}
      let r = fp.call(this, t, voix);
      /* v13 (22 déc. 2026) : « di zans » (10 ans) était lu « di zens » : on colle la liaison au mot, et « ans » s'écrit « an »
         pour que la voix ne fasse pas sonner le s : « dizan », « sizan », « dizenfants ». */
      try { r = String(r).replace(/(?<![\p{L}])(di|si) ?z\s?(ans)(?![\p{L}])/giu, '$1zan').replace(/(?<![\p{L}])(di|si) ?z\s?h?(\p{L}+)/giu, '$1z$2'); } catch (e) {}
      return r;
    };
    fp2.__pre = true;
    remplace('fixPronunciation', fp2);
  }
  window.MNEMO_PRE_PRONONCIATION = prePrononciation;
})();

/* ============================================================
   v51 (25 déc. 2026, Stéphane : « quand on écoute le bilan, il faut pouvoir s'arrêter à un moment et reprendre au même
   moment ; là, si on coupe, on est obligé de tout relire : il faut un petit moteur avancer, reculer, pause »).
   LE LECTEUR DES BILANS. Le texte est lu phrase par phrase : ⏸ met en pause, ▶ reprend à la phrase où l'on s'est arrêté,
   ⏮ et ⏭ reculent ou avancent d'une phrase, ⏹ arrête et revient au début. Le passage lu est surligné et reste visible.
   Un clic sur un paragraphe fait commencer la lecture à cet endroit. Si on ferme le bilan, il garde la phrase où l'on en
   était : à la prochaine ouverture, ▶ Reprendre repart de là. Toutes les applis qui ont un bilan à lire en profitent.
   ============================================================ */
(function lecteurBilans() {
  const ev = (n) => { try { return (0, eval)(n); } catch (e) { return undefined; } };
  const remplace = (nom, f) => { try { window.__f = f; (0, eval)(`${nom} = window.__f`); delete window.__f; return true; } catch (e) { return false; } };
  const ob = ev('ouvreBilanTexte'), fb = ev('fermeBilanTexte');
  if (typeof ob !== 'function' || ob.__lecteur || !('speechSynthesis' in window)) return;
  let M = [], idx = 0, etat = 'arret', jeton = 0, cle = '';
  const synth = window.speechSynthesis;
  const garde = () => { try { if (cle) localStorage.setItem(cle, String(idx)); } catch (e) {} };
  const relit = () => { try { return Number(localStorage.getItem(cle)) || 0; } catch (e) { return 0; } };
  const $o = () => document.getElementById('bilan-texte');
  function decoupe() {
    const corps = $o().querySelector('.bt-corps'); M = [];
    corps.querySelectorAll('h2, h3, h4, p, .bt-base').forEach((el) => {
      if (el.tagName === 'P' && el.closest('.bt-base')) return;
      const c = el.cloneNode(true); c.querySelectorAll('.bt-base-tag, figure').forEach((x) => x.remove());
      const t = c.textContent.replace(/\s+/g, ' ').trim(); if (!t) return;
      const debut = M.length;
      t.split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÖØ-Ý«"0-9])/u).forEach((s) => { if (s.trim()) M.push({ el, t: s.trim() }); });
      el.classList.add('bt-cliquable'); el.title = 'Cliquer pour écouter à partir d\'ici';
      el.onclick = () => { idx = debut; etat = 'lecture'; dis(idx); };
    });
  }
  function surligne() {
    const o = $o(); if (!o) return;
    o.querySelectorAll('.bt-lu').forEach((x) => x.classList.remove('bt-lu'));
    const m = M[idx]; if (!m || etat === 'arret') return;
    m.el.classList.add('bt-lu');
    try { m.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
  }
  function boutons() {
    const o = $o(); if (!o) return;
    const b = o.querySelector('.bt-ecoute'); if (!b) return;
    b.textContent = etat === 'lecture' ? '⏸ Pause' : (idx > 0 ? '▶ Reprendre' : '🔊 Écouter');
    o.querySelectorAll('.bt-nav').forEach((x) => { x.hidden = etat === 'arret' && idx === 0; });
    const n = o.querySelector('.bt-ou'); if (n) n.textContent = M.length && (etat !== 'arret' || idx > 0) ? `phrase ${Math.min(idx + 1, M.length)} / ${M.length}` : '';
  }
  function dis(i) {
    jeton += 1; const j = jeton; synth.cancel();
    if (i >= M.length) { etat = 'arret'; idx = 0; garde(); surligne(); boutons(); return; }
    idx = Math.max(0, i); surligne(); boutons(); garde();
    let vol = 3; try { vol = ev('volumeLevel'); } catch (e) {}
    if (!vol) return;
    const pick = ev('pickFrenchVoice'), fix = ev('fixPronunciation'), ST = ev('VOICE_STYLES') || {};
    const v = typeof pick === 'function' ? pick('femme') : null;
    let txt = M[idx].t; try { if (typeof fix === 'function') txt = fix(txt, v); } catch (e) {}
    const u = new SpeechSynthesisUtterance(String(txt).replace(/…/g, ', '));
    u.lang = 'fr-FR'; if (v) u.voice = v;
    const st = ST.phrase || ST.good || { rate: 1, pitch: 1 };
    u.volume = vol / 5; u.rate = st.rate; u.pitch = st.pitch;
    u.onend = () => { if (j !== jeton || etat !== 'lecture') return; dis(idx + 1); };
    synth.speak(u);
  }
  function arme() {
    const o = $o(); if (!o) return;
    const tete = o.querySelector('.bt-tete'), b = o.querySelector('.bt-ecoute');
    if (!tete || !b) return;
    if (!o.querySelector('.bt-lecteur')) {
      const g = document.createElement('div'); g.className = 'bt-lecteur';
      b.replaceWith(g);
      g.innerHTML = '<button type="button" class="bt-nav bt-prec" title="Phrase précédente" aria-label="Phrase précédente">⏮</button>';
      g.appendChild(b);
      g.insertAdjacentHTML('beforeend', '<button type="button" class="bt-nav bt-suiv" title="Phrase suivante" aria-label="Phrase suivante">⏭</button><button type="button" class="bt-nav bt-stop" title="Arrêter et revenir au début" aria-label="Arrêter">⏹</button><span class="bt-ou"></span>');
      g.querySelector('.bt-prec').onclick = () => { idx = Math.max(0, idx - 1); if (etat === 'lecture') dis(idx); else { surligneArret(); } };
      g.querySelector('.bt-suiv').onclick = () => { idx = Math.min(M.length - 1, idx + 1); if (etat === 'lecture') dis(idx); else { surligneArret(); } };
      g.querySelector('.bt-stop').onclick = () => { jeton += 1; synth.cancel(); etat = 'arret'; idx = 0; garde(); surligne(); boutons(); };
    }
    const h2 = o.querySelector('.bt-corps h2');
    cle = `mnemo-lecture|${location.pathname}|${h2 ? h2.textContent : ''}`;
    jeton += 1; synth.cancel(); etat = 'arret';
    decoupe(); idx = Math.min(relit(), Math.max(0, M.length - 1));
    b.onclick = () => {
      if (etat === 'lecture') { etat = 'pause'; jeton += 1; synth.cancel(); garde(); boutons(); return; }
      etat = 'lecture'; dis(idx);
    };
    if (idx > 0) { etat = 'pause'; surligne(); }
    boutons();
  }
  function surligneArret() { if (etat === 'arret') etat = 'pause'; surligne(); garde(); boutons(); }
  const ob2 = function (...a) { const r = ob.apply(this, a); try { arme(); } catch (e) {} return r; };
  ob2.__lecteur = true; remplace('ouvreBilanTexte', ob2);
  if (typeof fb === 'function') remplace('fermeBilanTexte', function (...a) { if (etat === 'lecture') { etat = 'pause'; } jeton += 1; garde(); return fb.apply(this, a); });
  const st = document.createElement('style');
  st.textContent = '.bt-lecteur{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.bt-lecteur .bt-nav{border:1px solid #ded8cc;background:#fff;border-radius:18px;padding:5px 10px;cursor:pointer;font:600 .9rem Arial,sans-serif}.bt-lecteur .bt-nav[hidden]{display:none}.bt-ou{font:.8rem Arial,sans-serif;color:#8a7f6a;margin-left:4px}'
    + '.bt-corps .bt-lu{background:#fff3c4;box-shadow:-8px 0 0 #fff3c4,8px 0 0 #fff3c4;border-radius:4px;transition:background .3s}.bt-corps .bt-cliquable{cursor:pointer}';
  document.head.appendChild(st);
})();

/* ============================================================
   v52 (25 déc. 2026, Stéphane : « j'étais obligé de scroller ; il faut que l'ensemble tienne sur une page d'ordinateur :
   on remonte les titres, on élargit la réponse, on rapetisse l'image… qu'il y ait une espèce d'équilibre »).
   LA CORRECTION TIENT SUR L'ÉCRAN. Sur un écran d'ordinateur (au moins 900 pixels de large), après la réponse, on essaie dans
   l'ordre, en s'arrêtant dès que tout tient : 1. remonter le tableau (moins de marge en haut et en bas) ; 2. élargir le texte de
   la correction à toute la largeur du tableau ; 3. rapetisser les images (jamais moins de 170 pixels de haut) ; 4. mettre la
   première image à droite du texte ; 5. réduire un peu les caractères (jusqu'à 82 %). Tout est refait à chaque changement
   (« Approfondir », retour à la correction courte, image chargée, fenêtre redimensionnée).
   ============================================================ */
(function tableauSurUnePage() {
  const st = document.createElement('style');
  st.textContent = '.mm-fit-a.sentence-card{padding-top:14px !important;padding-bottom:40px !important}'
    + '.mm-fit-a #nat-sentence .mm-enonce{margin-top:0 !important}'
    + '.mm-fit-b #nat-sentence .mm-explic-tableau{max-width:none !important;width:auto !important;margin-left:0 !important;margin-right:0 !important}'
    + '.mm-fit-d #nat-sentence{display:block !important}.mm-fit-d #nat-sentence > .mm-enonce{display:block;text-align:center;margin-bottom:10px}'
    + '.mm-fit-d #nat-sentence > figure.mm-fit-cote{float:right;width:36% !important;max-width:36% !important;margin:24px 0 8px 18px !important}'
    + '.mm-fit-d #nat-sentence > figure.mm-fit-cote img{width:auto !important;max-width:100% !important;height:auto !important;margin:0 auto}';
  document.head.appendChild(st);
  let enCours = false, minuteur = 0, derniereCle = '';
  /* 31 déc. 2026 (Stéphane, S3324 : « la légende déborde un peu sur les boutons des diaporamas ») : ce qui dépasse, c'est
     ce qui sort de la page, mais aussi ce qui descend sur le bouton « Réécouter » ou sur les boutons « Pour aller plus loin » */
  /* 1er janv. 2027 (Stéphane, H835 dans le super quiz : « la mise en page est instable : le texte était centré, l'image en bas,
     puis tout d'un coup le texte passe à gauche, petit, et l'image à droite ») : dans le super quiz, l'appli est dans un cadre
     dont la hauteur suit le contenu avec un temps de retard ; la page du cadre semblait alors déborder un instant (quand on
     déplie la suite, par exemple), et l'ajustement passait à la mise en page serrée. Dans un cadre, seul compte le tableau :
     le texte et les images ne doivent pas descendre sur le bouton « Réécouter ». */
  const dansCadre = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  const trop = () => {
    let t = dansCadre ? -1e9 : document.documentElement.scrollHeight - window.innerHeight;
    try {
      const n = document.getElementById('nat-sentence'), card = n && n.closest('.sentence-card');
      if (n && card) {
        let lim = 1e9; card.querySelectorAll('[id$="listen-button"], .ecouter, .mm-renvoi-diapo.bas').forEach((b) => { if (b.offsetParent) lim = Math.min(lim, b.getBoundingClientRect().top - 14); });
        if (lim < 1e9) t = Math.max(t, Math.ceil(n.getBoundingClientRect().bottom - lim));
      }
    } catch (e) {}
    return t;
  };
  function ajuste() {
    const n = document.getElementById('nat-sentence'); const card = n && n.closest('.sentence-card');
    if (!n || !card || enCours) return;
    /* v203 : si rien n'a changé depuis le dernier ajustement (même texte, mêmes images chargées, même fenêtre, mêmes
       volets ouverts), on ne refait rien : sinon chaque ajustement, en déplaçant une figure, réveillait les autres
       observateurs de la page, qui relançaient l'ajustement : l'image s'ouvrait et se refermait sans fin. */
    const cle = [window.innerWidth, window.innerHeight, (n.querySelector('.mm-explic-tableau') || {}).textContent || '', n.querySelectorAll('img').length,
      [...n.querySelectorAll('img')].filter((i) => i.complete).length, [...n.querySelectorAll('[aria-expanded]')].map((x) => x.getAttribute('aria-expanded')).join(''),
      (n.querySelector('.mm-enonce') || {}).textContent || ''].join('|');
    if (cle === derniereCle) return;
    derniereCle = cle;
    enCours = true;
    let fOrig = 0;
    try {
      { const e0 = n.querySelector('.mm-explic-tableau'); if (e0) { if (e0.dataset.fitFs) e0.style.fontSize = e0.dataset.fitFs0 || ''; fOrig = parseFloat(getComputedStyle(e0).fontSize) || 0; e0.dataset.fitF0 = fOrig; } }
      /* on repart de zéro */
      card.classList.remove('mm-fit-a', 'mm-fit-b', 'mm-fit-d');
      const ex = n.querySelector('.mm-explic-tableau');
      n.querySelectorAll('.mm-fit-cote').forEach((f) => { f.classList.remove('mm-fit-cote'); if (f.dataset.fitMove && ex) { ex.after(f); delete f.dataset.fitMove; } });
      n.querySelectorAll('img[data-fit], svg[data-fit]').forEach((i) => { i.style.maxHeight = ''; delete i.dataset.fit; });
      if (ex && ex.dataset.fitFs) { ex.style.fontSize = ex.dataset.fitFs0 || ''; delete ex.dataset.fitFs; }
      if (!ex || window.innerWidth < 900 || n.offsetParent === null) return;
      if (trop() <= 0) return;
      card.classList.add('mm-fit-a'); if (trop() <= 0) return;
      card.classList.add('mm-fit-b'); if (trop() <= 0) return;
      /* 31 déc. 2026 (Stéphane, S3324 : « réduire un tout petit peu les caractères de la réponse, elle occupe trop de place
         par rapport à l'image ») : avant de rapetisser l'image, ce sont d'abord les caractères qui diminuent un peu */
      if (ex && n.querySelector('img, svg')) {
        const f0 = parseFloat(getComputedStyle(ex).fontSize);
        ex.dataset.fitFs0 = ex.style.fontSize || ''; ex.dataset.fitFs = '1';
        for (let k = 0.97; k >= 0.85 && trop() > 0; k -= 0.03) ex.style.fontSize = `${Math.round(f0 * k * 10) / 10}px`;
        if (trop() <= 0) return;
      }
      /* 30 déc. 2026 (Stéphane : « la carte et les photos s'adaptent à la page, sans avoir à descendre ») : les cartes de la correction aussi */
      const imgs = [...n.querySelectorAll(':scope > figure img, :scope > .mm-figure img, :scope > span.mm-figure svg, .hg-carte > svg, .hg-lieu-correction svg, .hg-lieu-correction img, .mnemo-cote img, .mnemo-cote svg, .mnemo-images img, figure.hg-doc img')].filter((i) => i.getBoundingClientRect().height > 0);
      if (imgs.length) {
        const surplus = trop();
        imgs.forEach((i) => {
          const h = i.getBoundingClientRect().height;
          const cible = Math.max(130, h - surplus);
          if (cible < h) { i.style.maxHeight = `${Math.round(cible)}px`; i.style.width = 'auto'; i.dataset.fit = '1'; }
        });
        if (trop() <= 0) return;
        const fig = n.querySelector(':scope > figure');
        if (fig && ex) {
          imgs.forEach((i) => { i.style.maxHeight = ''; delete i.dataset.fit; });
          fig.classList.add('mm-fit-cote'); card.classList.add('mm-fit-d');
          if (fig.compareDocumentPosition(ex) & Node.DOCUMENT_POSITION_PRECEDING) { fig.dataset.fitMove = '1'; n.insertBefore(fig, ex); }
          if (trop() <= 0) return;
          /* 31 déc. 2026 (O2158, la stèle de Hammurabi, une image haute) : à droite du texte, l'image rapetisse aussi
             tant que la page déborde (jamais moins de 170 pixels de haut) */
          fig.querySelectorAll('img').forEach((i) => { let h = i.getBoundingClientRect().height; while (trop() > 0 && h > 170) { h = Math.max(170, h - 20); i.style.maxHeight = `${h}px`; i.dataset.fit = '1'; } });
          if (trop() <= 0) return;
        }
      }
      if (ex) {
        const f0 = parseFloat(getComputedStyle(ex).fontSize);
        if (!ex.dataset.fitFs) ex.dataset.fitFs0 = ex.style.fontSize || ''; ex.dataset.fitFs = '1';
        for (let k = 0.95; k >= 0.82 && trop() > 0; k -= 0.03) ex.style.fontSize = `${Math.round(f0 * k * 10) / 10}px`;
      }
    } catch (e) {} finally {
      regagne(); setTimeout(regagne, 450); setTimeout(regagne, 1200);
      /* v203 (Stéphane, M403 : « l'image s'ouvre, se referme, en complète vibration ») : nos propres changements (classes,
         tailles) déclenchaient à nouveau l'observateur, qui relançait l'ajustement, et ainsi de suite. On les oublie. */
      if (obs) obs.takeRecords();
      enCours = false;
    }
  }
  /* 31 déc. 2026 (Stéphane : « équilibrer, que rien ne soit serré ») : une fois que tout tient, s'il reste de la place
     sous la correction (l'image a rapetissé depuis, par exemple), les caractères puis les images regagnent ce qu'on leur
     avait pris, sans jamais redéborder */
  function regagne() {
    try {
      const n = document.getElementById('nat-sentence'); if (!n || enCours) return;
      const ex2 = n.querySelector('.mm-explic-tableau'); if (!ex2 || trop() > 0) return;
      const fOrig = +ex2.dataset.fitF0 || 0;
      let f = parseFloat(getComputedStyle(ex2).fontSize) || 0, g = 0;
      while (ex2.dataset.fitFs && fOrig && f < fOrig - 0.1 && g < 40) { g += 1; const f2 = Math.min(fOrig, f + 0.5); ex2.style.fontSize = `${f2}px`; if (trop() > 0) { ex2.style.fontSize = `${f}px`; break; } f = f2; }
      n.querySelectorAll('img[data-fit], svg[data-fit]').forEach((i) => { let h = parseFloat(i.style.maxHeight) || 0, g2 = 0; while (h && g2 < 60) { g2 += 1; i.style.maxHeight = `${h + 10}px`; if (trop() > 0 || i.getBoundingClientRect().height < h + 5) { i.style.maxHeight = `${h}px`; break; } h += 10; } });
    } catch (e) {} finally { if (obs) obs.takeRecords(); }
  }
  window.MNEMO_FIT_REGAGNE = regagne;
  let obs = null;
  const plusTard = () => { clearTimeout(minuteur); minuteur = setTimeout(ajuste, 60); };
  const branche = () => {
    const n = document.getElementById('nat-sentence'); if (!n) { setTimeout(branche, 500); return; }
    obs = new MutationObserver(() => { if (!enCours) plusTard(); }); obs.observe(n, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'aria-expanded'] });   /* 30 déc. 2026 : aussi quand on déplie la correction */
    n.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') plusTard(); }, true);
  };
  window.addEventListener('resize', plusTard);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', branche); else branche();
})();

/* v14 (29 déc. 2026, Stéphane : « la voix lit "Question de cours". Elle n'a pas à lire ça, elle lit simplement la question
   elle-même ») : l'étiquette écrite en haut du tableau (Question de cours, de culture, sur le bilan, sur le diaporama) est faite
   pour les yeux. Quand une question n'a pas de texte à dire préparé à part, la voix lisait l'énoncé entier, étiquette comprise.
   On retire maintenant l'étiquette du début de tout ce que la voix va dire. */
(function () {
  const ETIQ = /^\s*(?:Question de cours|Question de culture|Question culturelle|Question sur le bilan|Question sur le diaporama|Exercice)\s*[:.·—-]?\s*/i;
  /* 29 déc. 2026 (Stéphane, d'après l'atelier phonétique : « choisit-il = choisi-tile », « mesure-t-on = mesure-ton ») :
     dans une inversion, la voix lit mieux quand la liaison est collée au pronom. On l'écrit ainsi, pour la voix seulement. */
  /* 29 déc. 2026 (Stéphane) : une majuscule accentuée (« À », « É ») est lue « A accent grave ». Pour la voix seulement,
     on l'écrit en minuscule : « à », « école » se lisent normalement. Le texte affiché garde ses majuscules. */
  const majAccents = (t) => String(t).replace(/[ÀÂÄÉÈÊËÎÏÔÖÙÛÜÇŒÆ]/g, (c) => c.toLowerCase());
  /* 31 déc. 2026 (Stéphane) : deux familles de voix lisent les inversions différemment.
     — Hortense, Julie et Paul (les voix de Windows) : « fè-tile », « reconnè-ton », avec le trait d'union.
     — Toutes les autres (Charline, les voix du smartphone…) : tout collé, « faitil », « reconnaîton », « atil ».
     Si la voix est inconnue : collé sur smartphone, trait d'union sur ordinateur. */
  const SUR_MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
  const familleVoix = (v) => { const n = (v && (v.name || v)) || ''; if (typeof n !== 'string' || !n) return SUR_MOBILE ? 'colle' : 'tile'; return /hortense|julie|paul/i.test(n) ? 'tile' : 'colle'; };
  const INV_DIT = { il: 'tile', elle: 'telle', on: 'ton', ils: 'tiles', elles: 'telles' };
  /* v206 : les écritures choisies dans la page « Test phonétique », par famille de voix. Celles gardées sur cet appareil
     (localStorage) s'appliquent tout de suite ; celles que Stéphane m'envoie sont recopiées ici. */
  const INV_PERSO = {
    tile: {},
    /* Test phonétique du 31 déc. 2026, Charline (PC) : les versions de Stéphane, puis (*) mes propositions sur son modèle
       « verbe + espace + til », pour celles qu'il a marquées sans version. */
    colle: {
      'vient-il': 'vient til', 'devient-il': 'devient til', 'prend-il': 'prent til', 'comprend-il': 'comprend til',
      'tient-il': 'tient til', 'connaît-il': 'connaît til', 'choisit-il': 'choisit til',
      'avait-il': 'avait til', 'eut-il': 'eut til', 'apprend-on': 'apprand ton', 'apprend-il': 'apprand til', 'prend-on': 'prent ton', 'prend-elle': 'prent telle', 'écrit-elle': 'écrit telle', 'utilise-t-on': 'utilise ton', /* (*) */
    },
  };
  /* ce que la voix canadienne du smartphone veut autrement que Charline (test du 31 déc. 2026) */
  const INV_MOBILE = { 'prend-il': 'prend-il' };   /* 2e test smartphone (31 déc.) : « eut til », « faisait telle », « fait til » suivent la règle ; « prend-il » se lit bien tel quel */
  /* et ce que Charline (ordinateur) veut autrement (test du 31 déc. 2026, 2e passage) */
  const INV_PC_COLLE = { 'fait-il': 'fait til' };
  const persoInv = (f) => { let l = {}; try { l = JSON.parse(localStorage.getItem(`mnemo-phonetique-inv-${f}`) || '{}') || {}; } catch (e) {} return Object.assign({}, INV_PERSO[f], f === 'colle' ? (SUR_MOBILE ? INV_MOBILE : INV_PC_COLLE) : {}, l); };
  window.MNEMO_SUR_MOBILE = SUR_MOBILE; window.MNEMO_FAMILLE_VOIX = familleVoix;
  /* 31 déc. 2026 (Stéphane) : Charline lit « Qu'avait-il » comme « Que avait-il » : pour elle (et les autres voix de
     l'ordinateur, hors Hortense, Julie et Paul), on écrit le son « k » collé au mot suivant : « Kavait til », « Kécrit telle », « Kut til » (qu'eut-il). */
  const quColle = (t, F) => (F === 'colle' && !SUR_MOBILE
    /* 1er janv. 2027 (Stéphane, G18 et H63 : « qu'un texte » dit « qu'une texte », puis « oun milliard ») : « kun » se lisait
       « kune » ; « keun » se lit comme « jeun » : le son « un » */
    ? String(t).replace(/\b([Qq])u['’]un(?![\p{L}])/gu, (m, q) => (q === 'Q' ? 'Keun' : 'keun')).replace(/\b([Qq])u['’]eu(?=t)/g, (m, q) => (q === 'Q' ? 'Ku' : 'ku')).replace(/\b([Qq])u['’](?=[aeiouyàâäéèêëîïôöûüœh])/g, (m, q) => (q === 'Q' ? 'K' : 'k'))
    : String(t));
  /* 31 déc. 2026 (Stéphane : « Comment mesure-t-on un angle ? » : la voix dit « u-nangle », comme « une angle »).
     La liaison après « un » devant une voyelle s'écrit pour la voix selon la variante choisie dans la page Test phonétique :
     'n' → « un nangle », 'trait' → « un-nangle », 'pause' → « un, angle ». Sans choix, rien ne change. */
  const UN_CHOIX = { tile: 'n', colle: '', collePC: 'n' };   /* Charline sur ordinateur aussi : « un nangle » */   /* Hortense : « un nangle » (test du 31 déc. 2026) */
  const UN_MOTS_EXCLUS = /^(à|a|au|aux|et|ou|où|y|en|est|il|elle|on)$/i;
  const unVariante = (t, v) => (!v ? String(t) : String(t).replace(/\b([Uu]n) ([aeiouyàâäéèêëîïôöûüœ][\p{L}'’-]*)/gu, (m, un, w) => {
    if (UN_MOTS_EXCLUS.test(w) || w.length < 3) return m;
    return v === 'n' ? `${un} n${w}` : v === 'trait' ? `${un}-n${w}` : v === 'pause' ? `${un}, ${w}` : m;
  }));
  const unChoix = (F) => { let c = (F === 'colle' && !SUR_MOBILE ? UN_CHOIX.collePC : UN_CHOIX[F]) || ''; try { const l = localStorage.getItem(`mnemo-phonetique-un-${F}`); if (l !== null) c = l; } catch (e) {} return c; };
  window.MNEMO_UN_VARIANTE = unVariante;
  const inversionsDites = (t, voix) => { const F = familleVoix(voix), P = persoInv(F); return quColle(inversionsSeules(window.__MNEMO_UN_OFF ? t : unVariante(t, unChoix(F)), F, P), F); };
  window.MNEMO_QU_COLLE = (t, v) => quColle(t, familleVoix(v));
  const inversionsSeules = (t, F, P) => String(t).replace(/([\p{L}]+)-(?:t-)?(il|elle|on|ils|elles)(?![\p{L}'’-])/gu, (m, v, p) => {
    const perso = P[m.toLowerCase()];
    if (perso) return /^\p{Lu}/u.test(m) ? perso.charAt(0).toUpperCase() + perso.slice(1) : perso;
    /* 31 déc. 2026 (Stéphane, après le Test phonétique avec Hortense, puis Charline et le smartphone) : UNE SEULE RÈGLE pour
       toutes les voix. On garde le verbe tel qu'il est écrit, on enlève le trait d'union, et on ajoute « til », « telle » ou
       « ton » : « écrit til », « comprend til », « aime telle », « mesure ton », « viennent til », « A til ».
       Sans trait d'union, la voix ne peut plus y voir le mot anglais « tile ». Les exceptions sont dans INV_PERSO. */
    /* (2e test Hortense, même jour : exactement la même règle qu'avec les autres voix, circonflexe et « telle » compris) */
    return `${v} ${({ il: 'til', elle: 'telle', on: 'ton', ils: 'til', elles: 'telle' })[p]}`;
  });
  const branche = () => {
    if (typeof window.speak !== 'function' || window.speak.__sansEtiquette) return;
    const s0 = window.speak;
    /* 30 déc. 2026 (Stéphane : « 8 € on entend comme huit roses ») : pour la voix, € en toutes lettres, et le t de
       « huit » écrit, pour qu'il se lie bien à « euros » */
    const eurosDits = (t) => String(t).replace(/(\d+)(?:,(\d{1,2}))?[\s\u00a0\u202f]?€/g, (m, n, c) => `${n} ${n === '1' ? 'euro' : 'euros'}${c ? ` ${c.length === 1 ? c + '0' : c}` : ''}`)
      .replace(/(?<![\d,.])(1?8)[\s\u00a0]+(euros?)(?![\p{L}])/gu, (m, n) => `${n === '8' ? 'huite' : 'dix-huite'} euros`);
    /* v201 : « en s'accompagnant » était lu « en seconde, accompagnant » (la voix prend « s » pour l'abréviation de seconde) :
       pour la voix seulement, on colle le « s » au verbe (« en saccompagnant »), ce qui se prononce pareil. */
    /* v203 : noms propres mal lus (« Ötzi vit-il » entendu « six styles ») : écrits comme ils se disent, pour la voix seulement */
    const MOTS_DITS = [[/\bÖtzi\b/g, 'Eutsi'], [/\bötzi\b/g, 'eutsi']];
    const motsDits = (t) => MOTS_DITS.reduce((x, [re, d]) => x.replace(re, d), String(t));
    const enSeDit = (t) => String(t).replace(/\b([Ee]n) s['’](?=[a-zàâäéèêëîïôöûüœh])/g, '$1 s');
    /* la voix que l'appli va prendre (celle choisie dans « Mes paramètres techniques », sinon son choix automatique) */
    /* la voix dit la question comme le tableau l'écrit (« la tour Eiffel a-t-elle été construite ») */
    const retourneDit = (t) => { try { return /[Ee]st-ce qu/.test(t) && typeof window.MNEMO_INVERSE_NOMS === 'function' ? window.MNEMO_INVERSE_NOMS(t) : t; } catch (e) { return t; } };
    const voixDeLApp = (prefer) => { try { if (typeof window.pickFrenchVoice === 'function') return window.pickFrenchVoice(prefer); } catch (e) {}
      try { const nom = localStorage.getItem('mnemo-voix') || ''; return speechSynthesis.getVoices().find((x) => x.name === nom) || null; } catch (e) { return null; } };
    window.speak = function (t, ...a) { if (typeof t === 'string' && window.MNEMO_DIT_CONTEXTE) { try { t = window.MNEMO_DIT_CONTEXTE(t.replace(ETIQ, '')); } catch (e) {} } return s0.call(this, typeof t === 'string' ? majAccents(inversionsDites(eurosDits(enSeDit(motsDits(retourneDit(t.replace(ETIQ, ''))))), voixDeLApp(a[0]))) : t, ...a); };
    window.speak.__sansEtiquette = true;
  };
  branche();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', branche);
})();
/* ============================================================
   29 déc. 2026 (Stéphane : « au départ n'apparaît que l'élément de réponse ; puis une petite flèche : si tu veux aller
   plus loin, déplie l'autre partie du texte, comme une paperolle ; et encore plus loin, la troisième »).
   LA CORRECTION QUI SE DÉPLIE, pour toutes les applications (MNEMOHISTOGEO a la sienne, la même) :
   1. l'élément de réponse (la phrase-réponse, en tête de l'explication) ;
   2. la première explication (le reste de l'explication) ;
   3. la deuxième explication, s'il y en a une (l'approfondissement), sans répéter ce qui a déjà été dit.
   La voix lit l'élément de réponse, puis chaque partie au moment où le joueur la déplie. On travaille sur le tableau
   tel qu'il est écrit (images, mots en rouge, tableaux compris) : on coupe juste après la phrase-réponse.
   ============================================================ */
(function () {
  const st = document.createElement('style');
  st.textContent = '.mm-explic-tableau .mnemo-phrase strong,.mm-explic-tableau .mnemo-phrase b,.mm-explic-tableau strong.mnemo-jaune{color:#ffe066 !important}' /* 30 déc. 2026 : la réponse en jaune, dans toutes les applis */ + '.mm-explic-tableau.mc-dep .mnemo-phrase{display:inline}.mc-dep-p.ouvert[style*="--bloc"]{display:block}' + '.mc-dep-p{display:none;opacity:0}.mc-dep-p.ouvert{display:inline;animation:mc-dep-dep .6s ease forwards}@keyframes mc-dep-dep{from{opacity:0}to{opacity:1}}' + '.mc-dep-b{display:inline-flex;vertical-align:middle;margin:0 .25em;padding:2px 3px;background:transparent;border:0;cursor:pointer;border-radius:4px;transition:transform .3s,background .3s}' + '.mc-dep-b:hover{background:rgba(246,231,168,.18)}.mc-dep-b.ouvert{transform:rotate(-12deg) scale(.9);opacity:.75}.mc-dep-b[hidden]{display:none}';
  document.head.appendChild(st);
  const plat = (x) => String(x || '').replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  /* 30 déc. 2026 (Stéphane : « le mot important toujours en jaune ») : si la première phrase de la correction n'a aucun mot
     en gras (donc en jaune au tableau), on y met en jaune la bonne réponse quand elle y est écrite. */
  function jaunit(span, q) {
    try {
      const mp = span.querySelector('.mnemo-phrase');
      const zone = mp || span;
      const premiere = (() => { const t = zone.textContent; const m = /[.!?](?=\s+[A-ZÀ-Ý«]|\s*$)/.exec(t); return m ? t.slice(0, m.index + 1) : t; })();
      const gras = [...zone.querySelectorAll('strong, b')].some((g) => premiere.includes(g.textContent.trim()) && g.textContent.trim());
      if (gras) return;
      const rep = String(q.rep ?? q.bonne ?? '').replace(/<[^>]+>/g, '').replace(/^\s*(c'est|ce sont|il|elle|ils|elles|on)\s+/i, '').trim();
      if (rep.length < 2 || rep.length > 80) return;
      const lim = premiere.length;
      const tw = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT); let n, pos = 0;
      const re = new RegExp(`(?<![\\p{L}\\p{N}])${rep.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]")}(?![\\p{L}\\p{N}])`, 'iu');
      while ((n = tw.nextNode())) {
        if (pos >= lim) break;
        const m = re.exec(n.nodeValue);
        if (m && pos + m.index < lim && !n.parentElement.closest('strong, b, a')) {
          const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
          const st = document.createElement('strong'); st.className = 'mnemo-jaune'; r.surroundContents(st); return;
        }
        pos += n.nodeValue.length;
      }
    } catch (e) { /* au moindre doute, on laisse */ }
  }
  /* 31 déc. 2026 (Stéphane : « le texte de la réponse est plus petit que le titre : c'est trop petit, on a du mal à lire ;
     adapter la taille des caractères de façon à ne pas laisser de vide ») : la correction s'écrit au moins aussi grand que
     la question ; s'il reste de la place au tableau (pas d'image dans la correction), elle grandit, jusqu'à 1,3 fois
     la question, sans jamais passer sous le bouton « Réécouter ». */
  /* 31 déc. 2026 (Stéphane : « utilise bien toute la page ; le schéma est un peu serré, desserre-le ; ce sont souvent les images
     qui sont trop serrées ») : LE TABLEAU REMPLI. Le texte du tableau prend plus de largeur, et les images et les schémas
     grandissent tant qu'il reste de la place au-dessus du bouton « Réécouter », sans jamais faire défiler le tableau. */
  (function () {
    const st = document.createElement('style');
    st.textContent = '#nat-sentence.sentence{max-width:min(94%,1120px)}#nat-sentence .mnemo-images .hg-doc{max-width:none}#nat-sentence .mnemo-cote{max-width:100% !important;width:auto !important}#nat-sentence .mnemo-cote > *{max-width:none !important;flex:0 0 auto !important}'
      /* 1er janv. 2027 (Stéphane, captures sur téléphone : l'image minuscule, ou au contraire poussée hors du tableau) :
         sur un écran étroit, les images se rangent l'une sous l'autre, à la largeur du tableau, et le tableau s'allonge */
      + '@media (max-width:699px){#nat-sentence .mnemo-cote{display:flex !important;flex-wrap:wrap !important;justify-content:center !important;gap:12px !important}'
      + '#nat-sentence .mnemo-cote > *{flex:0 1 100% !important;max-width:100% !important;margin-left:0 !important;margin-right:0 !important}'
      + '#nat-sentence figure, #nat-sentence .mm-figure, #nat-sentence .hg-lieu-correction{max-width:100% !important;float:none !important;margin-left:auto !important;margin-right:auto !important}'
      + '#nat-sentence img{max-width:100% !important;max-height:42vh !important;width:auto !important;height:auto !important;margin-left:auto;margin-right:auto}'
      + '#nat-sentence svg:not(button svg){max-width:100% !important;height:auto !important}}'
      /* 1er janv. 2027 (Stéphane, H1162 : la carte et le tableau de Vanderlyn, côte à côte, débordaient du tableau des deux côtés) :
         sur un écran large, deux images côte à côte se partagent la largeur du tableau, chacune au plus la moitié */
      + '@media (min-width:700px){#nat-sentence .mnemo-cote:has(> :nth-child(2)){width:100% !important;display:flex !important;flex-wrap:nowrap !important;justify-content:center !important;align-items:flex-start !important;gap:18px !important}'
      + '#nat-sentence .mnemo-cote:has(> :nth-child(2)) > *{flex:0 1 auto !important;min-width:0 !important;max-width:calc(50% - 9px) !important;left:auto !important;margin-left:0 !important;margin-right:0 !important}'
      + '#nat-sentence .mnemo-cote:has(> :nth-child(2)) > * :is(img,svg:not(button svg)){max-width:100% !important;height:auto !important}}';
    (document.head || document.documentElement).appendChild(st);
  })();
  const remplit = () => {
    try {
      const z = document.getElementById('nat-sentence'); if (!z) return;
      const card = z.closest('.sentence-card, .nat-sentence-card'); if (!card || !card.offsetParent) return;
      const figs = [...z.querySelectorAll('svg, img')].filter((el) => {
        if (el.closest('button, .mnemo-loupe-btn, .mj-bloc, .hg-jaquette')) return false;
        if (el.tagName.toLowerCase() === 'svg' && el.parentElement && el.parentElement.closest('svg')) return false;
        if (!el.dataset.w0) { el.style.width = ''; el.style.height = ''; const b = el.getBoundingClientRect(); if (b.width < 80 || b.height < 50) return false; el.dataset.w0 = b.width; el.dataset.h0 = b.height; }
        return +el.dataset.w0 >= 80;
      });
      if (!figs.length) return;
      /* 1er janv. 2027 : sur un écran étroit (téléphone), pas d'agrandissement calculé ; ce sont les règles CSS ci-dessus */
      if (window.innerWidth < 700) { figs.forEach((el) => { el.style.width = ''; el.style.height = ''; el.style.maxWidth = ''; el.style.maxHeight = ''; }); return; }
      /* quand la correction est trop longue pour l'écran, c'est l'ajustement « tient sur une page » (plus bas) qui décide
         de la taille des images : on lui laisse la main */
      if (card.matches('.mm-fit-d') || z.querySelector('[data-fit]')) { figs.forEach((el) => { el.style.width = ''; el.style.height = ''; el.style.maxWidth = ''; if (!el.dataset.fit) el.style.maxHeight = ''; }); if (window.MNEMO_FIT_REGAGNE) window.MNEMO_FIT_REGAGNE(); return; }
      const pose = (k) => figs.forEach((el) => {
        const w = Math.round(+el.dataset.w0 * k), h = Math.round(+el.dataset.h0 * k);
        if (el.tagName.toLowerCase() === 'img') { el.style.maxHeight = 'none'; el.style.maxWidth = 'none'; el.style.width = `${w}px`; el.style.height = `${h}px`; }
        else { el.style.maxHeight = 'none'; el.style.maxWidth = 'none'; el.style.width = `${w}px`; el.style.height = `${h}px`; }
      });
      pose(1);
      /* 31 déc. 2026 (Stéphane, S3324 : « la légende déborde un peu sur les boutons des diaporamas ») : la limite est le
         plus haut des éléments du bas du tableau, le bouton « Réécouter » ET les boutons « Pour aller plus loin » */
      const limite = () => { const cb = card.getBoundingClientRect().bottom - 64; let m = cb; card.querySelectorAll('[id$="listen-button"], .ecouter, .mm-renvoi-diapo.bas').forEach((b) => { if (b.offsetParent) m = Math.min(m, b.getBoundingClientRect().top - 22); }); return m; };
      /* les images d'une même rangée (côte à côte) ne doivent pas dépasser la largeur du tableau */
      const W = z.getBoundingClientRect().width - 24;
      const rangs = [];   /* deux images dont les hauteurs se chevauchent sont sur la même rangée */
      figs.forEach((el) => { const b = el.getBoundingClientRect(); const r = rangs.find((x) => b.top < x.bas - 10 && b.bottom > x.haut + 10); if (r) { r.w += b.width + 40; r.haut = Math.min(r.haut, b.top); r.bas = Math.max(r.bas, b.bottom); } else rangs.push({ w: b.width + 40, haut: b.top, bas: b.bottom }); });
      const kW = Math.min(...rangs.map((x) => W / x.w));
      const deb = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      /* 2 janv. 2027 (Stéphane, H1269 : quand on déplie l'explication longue, l'image sortait de l'écran) : ce qui dépasse
         déjà se mesure avec des images minuscules, c'est-à-dire ce que le texte seul fait dépasser, et non plus avec l'image
         à sa taille de départ */
      pose(0.05); const deb0 = deb(); pose(1);
      const ok = () => z.getBoundingClientRect().bottom <= limite() && card.scrollHeight <= card.clientHeight + 1 && deb() <= deb0 + 1;
      const ajuste = () => {
        let k = Math.min(1.9, kW);
        /* 1er janv. 2027 (Stéphane, H1162 : la carte et le tableau de Vanderlyn débordaient du tableau, à gauche et à droite) :
           quand deux images côte à côte sont déjà plus larges que le tableau, elles rapetissent pour y tenir (avant, on ne
           descendait jamais sous leur taille de départ) */
        if (k <= 1.02 && kW >= 1) { k = 1; pose(1); if (ok()) return 1; }
        pose(k);
        /* trop grand (par exemple quand la suite de la correction se déplie) : l'image rapetisse, jusqu'au tiers de sa taille */
        const kMin = Math.min(0.3, kW);
        let n = 0; while (!ok() && k > kMin && n < 60) { k = Math.max(kMin, k - 0.05); pose(k); n += 1; }
        return k;
      };
      let k = ajuste();
      /* 31 déc. 2026 (Stéphane, S3324 : « la réponse occupe un peu trop de place par rapport à l'image ») : quand l'image a dû
         beaucoup rapetisser, ou que rien ne tient, ce sont les caractères de la correction qui diminuent un peu (jusqu'à
         environ un cinquième), et l'image reprend la place gagnée */
      const tx = z.querySelector('.mm-explic-tableau');
      if (tx && (k < 0.9 || !ok())) {
        let f = parseFloat(getComputedStyle(tx).fontSize) || 20; const fmin = Math.max(16, Math.round(f * 0.8));
        while ((k < 0.9 || !ok()) && f > fmin) { f -= 1; tx.style.fontSize = `${f}px`; k = ajuste(); }
      }
    } catch (e) {}
  };
  /* 31 déc. 2026 (Stéphane, O621 : « la page est un peu vide ; centre davantage la réponse ») : une correction courte, sans
     image, descend au milieu du tableau au lieu de rester collée en haut */
  const centre = () => {
    try {
      const z = document.getElementById('nat-sentence'); if (!z) return;
      const card = z.closest('.sentence-card, .nat-sentence-card'); if (!card || !card.offsetParent) return;
      z.style.marginTop = '';
      if (!z.querySelector('.mm-explic-tableau') || [...z.querySelectorAll('img, svg')].some((el) => !el.closest('button'))) return;
      const btn = card.querySelector('[id$="listen-button"], .ecouter');
      const lim = Math.min(card.getBoundingClientRect().bottom - 64, btn ? btn.getBoundingClientRect().top - 22 : 1e9);
      const libre = lim - z.getBoundingClientRect().bottom;
      if (libre > 120) z.style.marginTop = `${Math.round(Math.min(libre * 0.45, 260))}px`;
    } catch (e) {}
  };
  const remplit0 = remplit;
  window.MNEMO_REMPLIT = () => { remplit0(); centre(); };
  { let t = null; const relance = () => { clearTimeout(t); t = setTimeout(() => { remplit(); centre(); }, 350); };
    const brancheR = () => { const z = document.getElementById('nat-sentence'); if (!z || z.__remplit) return; z.__remplit = true;
      new MutationObserver((ml) => { if (ml.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches?.('figure, .mm-figure, .mnemo-images, .mm-explic-tableau, svg, img') || n.querySelector?.('svg, img'))) || m.type === 'attributes')) relance(); }).observe(z, { childList: true, subtree: true });
      z.addEventListener('load', relance, true);   /* une image qui finit de se charger change la place prise */
      document.addEventListener('click', (e) => { if (e.target.closest?.('.mc-dep-b, .hg-dep-b')) setTimeout(relance, 60); }, true); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', brancheR); else brancheR();
    setTimeout(brancheR, 1500); window.addEventListener('resize', () => { document.querySelectorAll('#nat-sentence [data-w0]').forEach((el) => { delete el.dataset.w0; delete el.dataset.h0; }); relance(); }); }
  window.MNEMO_TAILLE_CORR = (span) => {
    try {
      if (!span) return;
      const en = document.querySelector('#nat-sentence .mm-enonce');
      /* 2 janv. 2027 (Stéphane, O1385 et O1691 : « beaucoup trop gros pour les quelques lignes ») : on mesure la question à sa
         taille naturelle (sans la taille imposée après la correction, sinon question et correction se font grossir l'une
         l'autre), et la correction ne dépasse pas 26 pixels, la taille de G33 que Stéphane trouve « parfaite » */
      let fe = 0;
      /* 2 janv. 2027 (H1683 trop petit à côté de O259) : après la réponse, une règle réduit la question quand elle contient un
         « cours » (en histoire-géo) ; on ne mesure donc plus la question elle-même, mais la zone du tableau, qui est la même
         partout : la question vaut 1,1 fois sa taille, sans dépasser 2,1 rem */
      const zq = document.querySelector('#nat-sentence');
      if (zq) { const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; fe = Math.min(1.1 * (parseFloat(getComputedStyle(zq).fontSize) || 0), 2.1 * rem); }
      if (!fe && en) { const v = en.style.getPropertyValue('font-size'), pr = en.style.getPropertyPriority('font-size'); if (v) en.style.removeProperty('font-size'); fe = parseFloat(getComputedStyle(en).fontSize) || 0; if (v) en.style.setProperty('font-size', v, pr); }
      if (!fe) return;
      const base = Math.max(17, Math.min(26, Math.round(fe * 0.8)));
      span.style.fontSize = `${base}px`;
      const card = span.closest('.sentence-card, .nat-sentence-card') || span.parentElement;
      if (!card || span.querySelector('img, svg, .mj-bloc, .hg-carte, figure') || card.querySelector('.mm-jaq-question')) return;
      /* une image ou un schéma accompagne la correction : le texte ne grossit pas, la place va à l'image */
      const zn = span.closest('#nat-sentence');
      if (zn && [...zn.querySelectorAll('img, svg')].some((el) => !el.closest('button, .mnemo-loupe-btn') && !(el.parentElement && el.parentElement.closest('svg')))) return;
      setTimeout(() => {
        try {
          const bas = () => { const btn = card.querySelector('[id$="listen-button"], .ecouter'); const cb = card.getBoundingClientRect().bottom - 64; return Math.min(cb, btn ? btn.getBoundingClientRect().top - 8 : cb); };
          let f = base; const max = 26;
          while (f < max && span.getBoundingClientRect().bottom < bas() - 4 && card.scrollHeight <= card.clientHeight) { f += 1; span.style.fontSize = `${f}px`; }
          while (f > base && (span.getBoundingClientRect().bottom > bas() || card.scrollHeight > card.clientHeight)) { f -= 1; span.style.fontSize = `${f}px`; }
        } catch (e) {}
      }, 120);
    } catch (e) {}
  };
  window.deplieTableau = function (span, q, suite) {
    try {
      if (q) delete q.__dit;
      if (!span || !q || span.classList.contains('mc-dep') || span.classList.contains('hg-dep')) return false;
      jaunit(span, q);
      /* 30 déc. 2026 (Stéphane) : la correction s'écrit à la même taille que la question, pas plus grand */
      try { window.MNEMO_TAILLE_CORR(span); } catch (e) {}   /* 31 déc. 2026 : la taille de la correction (au moins celle de la question, plus grande s'il y a de la place) */
      const mp = span.querySelector('.mnemo-phrase');
      const r = document.createRange();
      if (mp) r.setStartAfter(mp);
      else {
        /* pas de phrase-réponse repérée : on coupe après la première phrase */
        const tw = document.createTreeWalker(span, NodeFilter.SHOW_TEXT); let n, ok = false;
        while ((n = tw.nextNode())) { const m = /[.!?»](?=\s+[A-ZÀ-Ý«])/.exec(n.nodeValue); if (m) { r.setStart(n, m.index + 1); ok = true; break; } }
        if (!ok) return false;
      }
      r.setEnd(span, span.childNodes.length);
      const avant = document.createRange(); avant.setStart(span, 0); avant.setEnd(r.startContainer, r.startOffset);
      /* 1er janv. 2027 (Stéphane, O107 : « hommeUn homme et une femme ») : le mot écrit dans un dessin n'est pas lu */
      const p1t = (() => { const d = document.createElement('div'); d.appendChild(avant.cloneContents()); d.querySelectorAll('svg, figure, .mm-figure, img, .mnemo-images').forEach((x) => x.remove()); return d.textContent.replace(/\s+/g, ' ').trim(); })();
      const tmp = document.createElement('div'); tmp.appendChild(r.cloneContents());
      const p2 = tmp.textContent.trim() ? tmp.innerHTML.trim() : '';
      if (!mp && tmp.textContent.trim().length < 30) return false;
      const deja = plat(`${p1t} ${tmp.textContent}`);
      const p3 = String(suite || '').split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý«])/).filter((ph) => { const k = plat(ph); return k && !deja.includes(k.slice(0, 50)); }).join(' ').trim();
      if (!p2 && !p3) return false;
      r.deleteContents();
      const fmt = (t) => (typeof nbspFr === 'function' ? nbspFr(t) : t);   // eslint-disable-line no-undef
      const etapes = [p2, p3 ? fmt(p3) : ''].filter(Boolean);
      /* un seul paragraphe : au bout de chaque partie, une petite page qui déplie la suite ; elle reste, pour replier */
      const PAGE = '<svg viewBox="0 0 16 18" width="0.95em" height="1.05em" aria-hidden="true"><path d="M2 1h8l4 4v12H2z" fill="#fffdf4" stroke="#7a5c35" stroke-width="1.2"/><path d="M10 1v4h4" fill="#e8d9b5" stroke="#7a5c35" stroke-width="1.2"/><path d="M4.5 8h7M4.5 10.5h7M4.5 13h5" stroke="#b39a6b" stroke-width="1"/></svg>';
      q.__dit = p1t;   /* la voix lit d'abord l'élément de réponse seul (q.explication ne change pas) */
      span.classList.add('mc-dep');
      const bloc = (t) => /<(table|div|p|ul|ol|br)\b/i.test(t);
      span.insertAdjacentHTML('beforeend', etapes.map((t, k) => `<button type="button" class="mc-dep-b" data-k="${k}"${k ? ' hidden' : ''} title="Lire la suite, si tu veux" aria-label="Lire la suite" aria-expanded="false">${PAGE}</button><span class="mc-dep-p" data-k="${k}"${bloc(t) ? ' style="--bloc:1"' : ''}> ${t}</span>`).join(''));
      const ferme = (k0) => {
        span.querySelectorAll('.mc-dep-p').forEach((x) => { if (Number(x.dataset.k) >= k0) x.classList.remove('ouvert'); });
        span.querySelectorAll('.mc-dep-b').forEach((x) => { const k = Number(x.dataset.k); if (k >= k0) { x.classList.remove('ouvert'); x.setAttribute('aria-expanded', 'false'); x.title = 'Lire la suite, si tu veux'; } if (k > k0) x.hidden = true; });
        q.__dit = [p1t, ...[...span.querySelectorAll('.mc-dep-p.ouvert')].map((x) => x.textContent)].join(' ');
        try { speechSynthesis.cancel(); } catch (x) {}
      };
      span.querySelectorAll('.mc-dep-b').forEach((b) => b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const k = Number(b.dataset.k), part = span.querySelector(`.mc-dep-p[data-k="${k}"]`);
        if (b.classList.contains('ouvert')) { ferme(k); return; }
        b.classList.add('ouvert'); b.setAttribute('aria-expanded', 'true'); b.title = 'Replier'; part.classList.add('ouvert');
        const s2 = span.querySelector(`.mc-dep-b[data-k="${k + 1}"]`); if (s2) s2.hidden = false;
        q.__dit = [p1t, ...[...span.querySelectorAll('.mc-dep-p.ouvert')].map((x) => x.textContent)].join(' ');
        const dit = part.textContent;
        try { if (typeof window.speak === 'function') window.speak(typeof window.voixMaths === 'function' ? window.voixMaths(dit) : dit, 'femme', 'phrase', true); } catch (x) {}
      }));
      return true;
    } catch (e) { return false; }
  };
})();
/* ============================================================
   30 déc. 2026 (Stéphane : « chaque question, maintenant, il faut qu'en rose apparaisse soit question de cours, soit question
   culturelle, soit exercice ») : l'étiquette rose, en haut du tableau, dit toujours d'où vient la question.
   - Question de cours : les quiz de cours et les questions du bilan ;
   - Question culturelle : les questions de culture et celles des diaporamas ;
   - Exercice : toutes les questions des exercices, qui n'avaient pas d'étiquette.
   ============================================================ */
(function () {
  const nom = (t) => (/culture|culturelle|diaporama/i.test(t) ? 'Question culturelle' : /cours|bilan/i.test(t) ? 'Question de cours' : t);
  function etiquette(q) {
    if (!q || typeof q.enonce !== 'string' || q.__etiq) return;
    if (/class="mm-cours"/.test(q.enonce)) q.enonce = q.enonce.replace(/(<span class="mm-cours">)([^<]*)/, (m, a, t) => a + nom(t));
    else if (/class="dq-cult"/.test(q.enonce)) { /* MNEMOGRAM : sa propre étiquette de culture */ }
    else if (q.enonce.trim()) q.enonce = `<span class="mm-cours">Exercice</span>${q.enonce}`;
    q.__etiq = true;
  }
  const st = document.createElement('style');
  st.textContent = '.mc-etiq-ex{display:block;text-align:center;color:#ff9ec7;font:600 .5em system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;margin:0 0 .5em}'
    /* 1er janv. 2027 (Stéphane, O2048 : « il faut déjà enlever "question culturelle" » dans la correction) : l'étiquette rose se
       voit pendant la question ; dès que la correction s'écrit au tableau, elle disparaît */
    + '#nat-sentence:has(.mm-explic-tableau) .mm-cours, #nat-sentence:has(.mm-explic-tableau) .mc-etiq-ex, #nat-sentence:has(.tx-explic) .mm-cours{display:none !important}';
  /* 1er janv. 2027, le soir (Stéphane : « supprime partout, dans les applications et dans le super quiz, les mentions en rose
     question culturelle, question de cours, exercice : c'est inutile, ça prend de la place et c'est ambigu ») : plus aucune
     étiquette rose, nulle part ; on n'en ajoute plus, et celles qu'écrivent les applis ne s'affichent plus */
  st.textContent += '.mm-cours, .mc-etiq-ex, .dq-cult, .sq-type{display:none !important}';
  document.head.appendChild(st);
  const SANS_ETIQUETTE = true;
  function branche() {
    if (SANS_ETIQUETTE) return;
    if (typeof window.showQuestion !== 'function' || window.showQuestion.__etiq) return;
    const s0 = window.showQuestion;
    window.showQuestion = function (...a) {
      try { const g = (0, eval)('typeof game !== "undefined" ? game : null'); if (g && g.questions) etiquette(g.questions[g.index]); } catch (e) {}
      const r = s0.apply(this, a);
      /* MNEMOGRAM : ses exercices écrivent une phrase à analyser, sans énoncé : l'étiquette « Exercice » se pose au-dessus */
      try {
        const ns = document.getElementById('nat-sentence');
        if (/\/gram\//.test(location.pathname) && ns && !ns.querySelector('.mm-cours, .dq-cult, .mc-etiq-ex')) ns.insertAdjacentHTML('afterbegin', '<span class="mc-etiq-ex">Exercice</span>');
      } catch (e) {}
      return r;
    };
    window.showQuestion.__etiq = true;
  }
  if (document.readyState === 'complete') branche(); else window.addEventListener('load', branche);
})();

/* 1er janv. 2027 (Stéphane : « sur le smartphone, les questions apparaissent en italique ; ça donne un côté un peu passéiste
   qui correspond bien au tableau noir ; on pourrait généraliser la pratique au PC et à la tablette ») :
   LA QUESTION S'ÉCRIT EN ÉCRITURE CURSIVE PARTOUT. Le téléphone prenait tout seul une police manuscrite ; on donne la même
   (Dancing Script, licence libre OFL, rangée dans le dossier polices) à tous les appareils. La correction ne change pas.
   Du coup, un titre d'œuvre ne peut plus se distinguer par l'italique dans la question : il s'écrit « entre guillemets »
   et souligné, pour qu'on ne le confonde pas avec des paroles ou un extrait. */
(function ecritureCursive() {
  const base = (() => { try { const s = [...document.scripts].find((x) => /affichage\.js/.test(x.src)); return s ? s.src.replace(/affichage\.js.*$/, '') : '../'; } catch (e) { return '../'; } })();
  const st = document.createElement('style');
  st.textContent = `@font-face{font-family:'Mnemo Cursive';src:url('${base}polices/dancing-script-latin-400-normal.woff2') format('woff2');font-weight:400;font-display:swap}`
    + `@font-face{font-family:'Mnemo Cursive';src:url('${base}polices/dancing-script-latin-600-normal.woff2') format('woff2');font-weight:600 700;font-display:swap}`
    + `@font-face{font-family:'Mnemo Caveat';src:url('${base}polices/caveat-latin-400-normal.woff2') format('woff2');font-display:swap}`
    + `@font-face{font-family:'Mnemo Kalam';src:url('${base}polices/kalam-latin-400-normal.woff2') format('woff2');font-display:swap}`
    + `@font-face{font-family:'Mnemo Patrick';src:url('${base}polices/patrick-hand-latin-400-normal.woff2') format('woff2');font-display:swap}`
    + '#nat-sentence .mm-enonce, .sq-question-cursive{font-family:var(--mnemo-q-police,"Mnemo Cursive"),"Mnemo Cursive",cursive !important;font-size:min(calc(1.1em * var(--mnemo-q-taille,1)),calc(2.1rem * var(--mnemo-q-taille,1)));letter-spacing:.01em}'
    + 'html.mnemo-c-police #nat-sentence .mm-explic-tableau{font-family:var(--mnemo-c-police) !important}'
    /* 1er janv. 2027 (Stéphane, T1246 : « tout en bleu, comme toutes les questions ») : dans la question, aucun mot en blanc ni en jaune */
    + '#nat-sentence .mm-enonce strong, #nat-sentence .mm-enonce b, #nat-sentence .mm-enonce .terme, #nat-sentence .mm-enonce .mnemo-jaune{color:inherit !important;font-weight:inherit !important}'
    /* 1er janv. 2027 (Stéphane, O32 : le t de « chocolat » restait blanc au lieu d'être rouge) : la lettre rouge reste rouge dans la
       question ; et les deux couleurs que l'atelier des questions sait poser (balises <rouge> et <bleu>) valent dans toutes les applis */
    + '#nat-sentence .lettre-rouge, #nat-sentence .mm-enonce .lettre-rouge, #nat-sentence .mm-enonce b.lettre-rouge{color:#ff1f1f !important}'
    + '#nat-sentence .mnemo-bleu, .mnemo-bleu{color:#8fd3ff !important}'
    + '#nat-sentence .mm-enonce .mm-cours, #nat-sentence .mm-enonce .mm-contexte + .x{font-family:Arial,sans-serif !important}'
    + '#nat-sentence .mm-enonce .mm-titre-q{font-style:normal !important;text-decoration:underline;text-underline-offset:.18em;text-decoration-thickness:1px}';
  (document.head || document.documentElement).appendChild(st);
  /* 1er janv. 2027 (Stéphane : « me donner la possibilité dans l'atelier des questions de régler moi-même la police et la
     taille des caractères, faire plusieurs essais, puis on généraliserait ») : les réglages viennent de reglages-affichage.json
     (à la racine du site, écrit par l'atelier) ; un essai fait dans l'atelier, sur cet ordinateur, passe avant (localStorage). */
  const POLICES = { cursive: '"Mnemo Cursive"', caveat: '"Mnemo Caveat"', kalam: '"Mnemo Kalam"', patrick: '"Mnemo Patrick"', comic: '"Comic Sans MS","Chalkboard SE"', georgia: 'Georgia,"Times New Roman",serif', arial: 'Arial,sans-serif' };
  window.MNEMO_POLICES = POLICES;
  const pose = (R) => {
    if (!R || typeof R !== 'object') return;
    const h = document.documentElement;
    if (R.q && POLICES[R.q.police]) { h.style.setProperty('--mnemo-q-police', POLICES[R.q.police]); window.__mnemoQPolice = R.q.police; }
    if (R.q && +R.q.taille > 0) h.style.setProperty('--mnemo-q-taille', String(+R.q.taille));
    if (R.c && POLICES[R.c.police]) { h.style.setProperty('--mnemo-c-police', POLICES[R.c.police]); h.classList.add('mnemo-c-police'); } else h.classList.remove('mnemo-c-police');
  };
  window.MNEMO_POSE_REGLAGES = pose;
  let essai = null; try { essai = JSON.parse(localStorage.getItem('mnemo-reglages-affichage') || 'null'); } catch (e) {}
  if (essai) pose(essai);
  else fetch(`${base}reglages-affichage.json`, { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).then(pose).catch(() => {});
  const GUIL_AV = /«[\s\u00a0\u202f]*$/, GUIL_AP = /^[\s\u00a0\u202f]*»/;
  const ORTHO = /\/ortho\//.test(location.pathname);   /* en orthographe, l'italique marque le mot étudié, pas un titre */
  const NON_TITRES = /^(le |la |l['’])?(Nautilus|Pourquoi-Pas ?\??|Titanic|Rocket|Victoria|Santa Maria|Mayflower|Beagle|Endeavour|Belem|Hermione|Homo sapiens|Homo erectus|Homo habilis|Canis lupus|Vacca|cuneus|dêmos|kratos|paries|gated community|Central Business District)$/i;
  function titres(racine) {
    /* 2 janv. 2027 (Stéphane, O1379 : « à chaque fois que tu cites un mot, en français ou en latin, il doit être entre guillemets ») :
       en orthographe, l'italique marque un mot cité : on l'encadre de guillemets (sans le souligner, ce n'est pas un titre) */
    if (ORTHO) {
      (racine || document).querySelectorAll('#nat-sentence em:not([data-cite]), #nat-sentence i:not([data-cite])').forEach((el) => {
        el.dataset.cite = '1';
        if (el.closest('.mm-cours, svg, button, .nature-button')) return;
        const av = el.previousSibling, ap = el.nextSibling;
        const dejaAv = av && av.nodeType === 3 && GUIL_AV.test(av.nodeValue), dejaAp = ap && ap.nodeType === 3 && GUIL_AP.test(ap.nodeValue);
        if (!dejaAv && !dejaAp && el.textContent.trim()) { el.before(document.createTextNode('«\u202f')); el.after(document.createTextNode('\u202f»')); }
      });
      return;
    }
    (racine || document).querySelectorAll('#nat-sentence .mm-enonce em:not([data-titre]), #nat-sentence .mm-enonce i:not([data-titre]), #nat-sentence .mm-enonce cite:not([data-titre])').forEach((el) => {
      el.dataset.titre = '1';
      if (el.closest('.mm-cours, svg, button')) return;
      /* 2 janv. 2027 (Stéphane, M666 : « le Nautilus n'est pas un titre ») : noms de bateaux, de machines, mots latins ou étrangers : l'italique reste, sans guillemets */
      if (NON_TITRES.test(el.textContent.trim())) return;
      el.classList.add('mm-titre-q');
      try { window.MNEMO_TITRES && window.MNEMO_TITRES.ajoute(el.textContent); } catch (e) {}
      const av = el.previousSibling, ap = el.nextSibling;
      const dejaAv = av && av.nodeType === 3 && GUIL_AV.test(av.nodeValue), dejaAp = ap && ap.nodeType === 3 && GUIL_AP.test(ap.nodeValue);
      if (!dejaAv && !dejaAp) { el.before(document.createTextNode('«\u202f')); el.after(document.createTextNode('\u202f»')); }
    });
  }
  /* 1er janv. 2027 (Stéphane, O1386 : « la question paraît trop fine par rapport à la réponse ; question et réponse doivent
     avoir la même taille de caractère ; et le tableau est trop grand par rapport au contenu ») :
     1. dès que la correction s'affiche, la question prend la taille de la correction, en tenant compte de l'écriture :
        une cursive paraît plus petite à taille égale, on la grossit d'autant ;
     2. sur ordinateur, un tableau sans image ni carte ne prend plus toute la hauteur : il s'ajuste à son contenu. */
  const ECHELLE = { cursive: 1.15, caveat: 1.2, kalam: 1.02, patrick: 1.1, comic: 1, georgia: 1, arial: 0.97 };
  const stP = document.createElement('style');
  stP.textContent = '@media (min-width:900px){.sentence-card.mm-leger{min-height:0 !important;height:auto !important;padding-top:46px !important;padding-bottom:84px !important}'
    + 'html.mnemo-sq .sentence-card.mm-leger{min-height:0 !important}'
    + '.sentence-card.mm-leger #nat-sentence{justify-content:flex-start !important}}';
  (document.head || document.documentElement).appendChild(stP);
  function proportions() {
    const z = document.getElementById('nat-sentence'); if (!z) return;
    const card = z.closest('.sentence-card');
    if (card) {
      /* 2 janv. 2027 (Stéphane, H501 : « le tableau est trop grand » pour une question courte) : seule une image VISIBLE rend le tableau « lourd » */
      const lourd = [...z.querySelectorAll('img, svg, .hg-jaquette, .mj-bloc')].some((e) => !e.closest('button, .mc-dep-b, .mm-cours, .loupe, [class*="loupe"]') && e.getBoundingClientRect().width > (e.tagName === 'svg' ? 120 : 40));
      const leger = !lourd && window.innerWidth >= 900;
      card.classList.toggle('mm-leger', leger);
      /* le tableau fin garde au moins la hauteur de la colonne des réponses, pour que les deux s'alignent */
      const ac = document.querySelector('.answer-card');
      /* on mesure le CONTENU de la colonne des réponses, pas sa hauteur : la colonne s'étire à la hauteur du tableau, et le tableau
         resté grand après une question à image gardait sa taille (les deux se tenaient l'un l'autre) */
      let hc = 0;
      if (leger && ac) {
        const t0 = ac.getBoundingClientRect().top; let bas = 0;
        [...ac.children].forEach((ch) => { if (ch.offsetParent !== null) bas = Math.max(bas, ch.getBoundingClientRect().bottom); });
        if (bas) hc = Math.round(bas - t0 + (parseFloat(getComputedStyle(ac).paddingBottom) || 0));
      }
      if (hc > 200) card.style.setProperty('min-height', `${hc}px`, 'important'); else if (card.style.getPropertyValue('min-height')) card.style.removeProperty('min-height');
    }
    const q = z.querySelector('.mm-enonce'), c = z.querySelector('.mm-explic-tableau');
    if (q && c) {
      const fs = parseFloat(getComputedStyle(c).fontSize) || 0; if (!fs) return;
      const t = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mnemo-q-taille')) || 1;
      const k = ECHELLE[window.__mnemoQPolice || 'cursive'] || 1;
      const voulu = `${(fs * k * t).toFixed(1)}px`;
      if (q.style.getPropertyValue('font-size') !== voulu) q.style.setProperty('font-size', voulu, 'important');
    } else if (q && q.dataset.mnemoTailleQ !== '1' && q.style.getPropertyPriority('font-size') === 'important' && !c) q.style.removeProperty('font-size');
  }
  let minuteur = null;
  const go = () => { try { titres(document); } catch (e) {} clearTimeout(minuteur); minuteur = setTimeout(() => { try { proportions(); } catch (e) {} }, 60); setTimeout(() => { try { proportions(); } catch (e) {} }, 900); };
  window.addEventListener('resize', go);
  try { new MutationObserver(() => go()).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();
