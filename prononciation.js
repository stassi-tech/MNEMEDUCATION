/* ======================================================================================
   MNEMEDUCATION — prononciation.js (23 déc. 2026, demande de Stéphane : brancher le Super quiz sur les mêmes réglages
   de prononciation que les autres applis). Le Super quiz n'avait aucune table : il lisait les mots tels quels.
   Ce fichier donne window.MNEMO_PRON.fix(texte, voix) :
   1. les règles générales des autres applis (Hawkins, « tous » pronom, liaison après « on », « ne l'est », noms en -os) ;
   2. la table commune et les tables propres à chaque voix ;
   3. les écritures publiées par l'atelier de prononciation (copie gardée sur l'appareil par les autres applis du site,
      puis la version à jour de Firebase quand elle est disponible).
   ====================================================================================== */
(function () {
const PRON_COMMUNE = {
  /* 29 déc. 2026 (Stéphane) : pas de liaison « océan nIndien » ; la virgule la coupe */
  'océan indien': 'océan, Indien',
  'sœur': 'seur',
  /* 2 janv. 2027 (Stéphane, M155 : « disparaît » était lu « disaraît ») */
  'disparaît': 'dispa-raît', 'disparaissent': 'dispa-raissent', 'disparaissait': 'dispa-raissait', 'disparaissaient': 'dispa-raissaient', 'disparaître': 'dispa-raître', 'disparaissant': 'dispa-raissant', 'disparu': 'dispa-ru', 'disparue': 'dispa-rue', 'disparus': 'dispa-rus', 'disparues': 'dispa-rues', 'disparition': 'dispa-rition', 'disparitions': 'dispa-ritions',
  'soeur': 'seur',
  'poisson': 'Pouasson',
  'paul': 'pol',
  /* v104 : export de l'atelier de prononciation du 25 novembre */
  'claquaient': 'clakè', 'claquais': 'clakè', 'claquait': 'clakè',
  'colomb': 'colon', 'gizeh': 'guizé', 'juteuses': 'jutt-euse',
  'moyen âge': 'moyen-âge', 'oeuf': 'euf', 'oeufs': 'eux', 'œuf': 'euf', 'œufs': 'eux',
  'sandwich': 'sand-witch', 'semer': 'semé', 'trampoline': 'tranpoline',
  /* v104 : liaisons oubliées ou fautives signalées par Stéphane, et mots mal lus */
  'sommes allés': 'sommes zallés', 'sommes allées': 'sommes zallées',
  "s'est assis": "s'est tassis", "s'est assise": "s'est tassise",
  'vont à': 'von ta', 'fait un': 'fè tun', 'en amérique': 'en nAmérique',
  'nez orange': 'né orange', 'chacun aura': 'chacun, aura',
  'chassent': 'chasse', 'gardent': 'garde', 'montons': 'mon-tons', 'gelaient': 'jelè', 'levons': 'leuvons',
  'les os': 'lé zo', 'des os': 'dé zo', 'ses os': 'sé zo',
  /* 7 déc. 2026 : signalés par Stéphane (mots lus à l'anglaise, liaisons oubliées) */
  'mœurs': 'meurs', 'moeurs': 'meurs', 'multiplications': 'multiplicassion', 'logarithmes': 'logaritme', 'logarithme': 'logaritme',
  'cent ans': 'sen tan', 'cents ans': 'sen zan', 'un an': 'un nan',
  /* 1er janv. 2027 (Stéphane : « elle dit les zhiéroglyphes ») : le h de hiéroglyphe est aspiré, pas de liaison */
  'les hiéroglyphes': 'lé iéroglyphes', 'des hiéroglyphes': 'dé iéroglyphes', 'ces hiéroglyphes': 'cé iéroglyphes', 'ses hiéroglyphes': 'sé iéroglyphes',
  'un hiéroglyphe': 'un, iéroglyphe', 'aux hiéroglyphes': 'o iéroglyphes', 'en hiéroglyphes': 'en, iéroglyphes',
  /* 1er janv. 2027 (Stéphane : « bon est prononcé bonne ») : pas de liaison après l'adverbe bon */
  'bon employé': 'bon, employé', 'bon est': 'bon, est', 'bon et': 'bon, et',
  /* 1er janv. 2027 (Stéphane, H1960) : liaison en z de « grandes écoles » */
  'grandes écoles': 'grande zécoles', 'grandes école': 'grande zécole', 'grandes entreprises': 'grande zentreprises', 'grandes étapes': 'grande zétapes', 'grandes inventions': 'grande zinventions', 'grandes îles': 'grande zîles', 'grandes idées': 'grande zidées',
  /* 1er janv. 2027 (Stéphane, H1162 « c'est pour cela qu'on a appelé… » : la liaison en n après « on » ne se faisait pas) */
  'on a': 'on na', "qu'on a": "qu'on na", 'on avait': 'on navait', "qu'on avait": "qu'on navait",
};
const PRON_PAR_VOIX = {
  'français france': { 'paul': '' },
  'français canada': { 'paul': '' },
  'hortense': { 'paul': '', 'sandwich': 'sandwitch' },
  'julie': { 'paul': '', 'sandwich': 'sandwitch' },
  'paul': { 'paul': '', 'sandwich': 'sandwitch' },
  'vivienne': { 'poisson': 'Poisson', 'juteuses': 'juteuse' },
  'rémy': { 'poisson': 'Poisson', 'juteuses': 'juteuse' },
  'jean': { 'juteuses': 'juteuse' }, 'antoine': { 'juteuses': 'juteuse' }, 'thierry': { 'juteuses': 'juteuse' },
  'denise': { 'juteuses': 'juteuse' }, 'henri': { 'juteuses': 'juteuse' }, 'eloise': { 'juteuses': 'juteuse' },
};
const sansAccents = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[()\-_]+/g, ' ').replace(/\s+/g, ' ').trim();
function pronOverrides(voice) {
  const name = sansAccents(voice && voice.name);
  if (!name) return null;
  const hits = Object.keys(PRON_PAR_VOIX).filter((part) => name.includes(sansAccents(part))).sort((a, b) => a.length - b.length);
  return hits.length ? Object.assign({}, ...hits.map((h) => PRON_PAR_VOIX[h])) : null;
}
const CLE = 'mnemo-prononciations-publiees';
/* 2 janv. 2027 (Stéphane, H917 : « Jésus-Christ » réglé dans l'atelier phonétique, mais la voix gardait l'ancienne lecture) :
   une écriture de l'atelier remplace celle du programme pour le même mot, même si les majuscules, l'apostrophe ou le « œ »
   ne sont pas écrits pareil ; sinon l'ancienne écriture passait la première et le mot de l'atelier n'était plus reconnu. */
const memeMot = (a, b) => String(a).toLowerCase().replace(/[’]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae') === String(b).toLowerCase().replace(/[’]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae');
function applique(d) {
  if (!d || typeof d !== 'object') return;
  Object.keys(d.c || {}).forEach((k) => { Object.keys(PRON_COMMUNE).forEach((k2) => { if (k2 !== k && memeMot(k, k2)) delete PRON_COMMUNE[k2]; }); });
  Object.assign(PRON_COMMUNE, d.c || {});
  Object.entries(d.v || {}).forEach(([voix, table]) => {
    /* même chose pour une écriture réglée pour une seule voix : elle doit porter le même nom que le mot du programme */
    const t2 = {}; Object.entries(table || {}).forEach(([k, v]) => { const k2 = Object.keys(PRON_COMMUNE).find((x) => memeMot(x, k)) || k; t2[k2] = v; });
    PRON_PAR_VOIX[voix] = Object.assign({}, PRON_PAR_VOIX[voix] || {}, t2);
  });
}
try { applique(JSON.parse(localStorage.getItem(CLE) || 'null')); } catch (e) {}
delete PRON_COMMUNE['en amérique'];
PRON_COMMUNE.exploration = 'explorassion';
function charge(db) {
  try {
    db.collection('prononciations').doc('commun').get().then((s) => {
      if (!s.exists) return;
      const d = s.data(), garde = { c: d.c || {}, v: d.v || {} };
      applique(garde); try { localStorage.setItem(CLE, JSON.stringify(garde)); } catch (e) {}
    }).catch(() => {});
  } catch (e) {}
}
const reEsc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const OS_MUET = new Set(['gros', 'dos', 'repos', 'propos', 'clos', 'enclos', 'éclos', 'héros', 'os', 'nos', 'vos', 'chaos', 'tournedos', 'dispos', 'campos', 'los']);
const OS_SAVANTS = new Set(['démos', 'logos', 'ethos', 'pathos', 'cosmos', 'kosmos', 'kouros', 'thanatos', 'éros', 'chronos', 'rhinocéros', 'albatros', 'mérinos', 'tacos', 'nachos', 'lotos', 'bios', 'topos']);
const FORCES = { hawkins: 'Hôkinnze' };
/* 30 déc. 2026 (Stéphane : « 8 € on entend comme huit roses ») : pour la voix, le symbole € s'écrit en toutes lettres,
   « 8 euros », « 2 euros 50 », « 1 euro » ; le texte affiché garde le symbole. */
const euros = (t) => String(t).replace(/(\d[\d\s\u00a0\u202f]*)(?:[.,](\d{1,2}))?[\s\u00a0\u202f]*€/g, (m, e, c) => {
  const n = e.replace(/[\s\u00a0\u202f]/g, ''); const u = n === '1' ? 'euro' : 'euros';
  return c ? `${n} ${u} ${c.length === 1 ? c + '0' : c}` : `${n} ${u}`;
}).replace(/€/g, 'euros').replace(/(?<![\d,.])(1?8) (euros?)(?![\p{L}])/gu, (m, n) => `${n === '8' ? 'huite' : 'dix-huite'} euros`);
function regles(t) {
  return euros(String(t || ''))
    .replace(/(?<![\p{L}\p{N}])(hawkins)(?![\p{L}\p{N}])/giu, (m) => (/Windows/i.test(navigator.userAgent || '') ? FORCES[m.toLowerCase()] || m : m))   /* 23 déc. 2026 : seulement pour la voix de Windows */
    .replace(/(?<![\p{L}])(ne|n['’]) ?l['’]est(?![\p{L}])/giu, (m, ne) => `${/^n['’]$/i.test(ne) ? ne : ne + ' '}lè`)
    .replace(/(?<![\p{L}\p{N}-])([Oo]n) (?=[aeiouyàâéèêëîïôöùûüœAEIOUYÀÂÉÈÊÎÔŒ])/gu, "$1 n'")
    .replace(/(?<![\p{L}\p{N}'’-])(tous|Tous|TOUS)(?![\p{L}\p{N}'’-])(?!\s+(?:les|ces|mes|tes|ses|nos|vos|leurs|ceux|celles|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|vingt|trente|cent|mille|\d)(?![\p{L}]))/gu, (m) => m + 's')
    .replace(/(?<![\p{L}\p{N}'’-])(\p{L}{2,}os)(?![\p{L}\p{N}'’-])/gu, (m) => { const b = m.toLowerCase(); if (OS_MUET.has(b)) return m; return (OS_SAVANTS.has(b) || /^\p{Lu}\p{Ll}/u.test(m)) ? m + 's' : m; });
}
function fix(text, voice) {
  /* 26 déc. 2026 : pas de silence au milieu d'une phrase pour des guillemets autour d'un mot ou de quelques mots */
  text = String(text || '').replace(/«[\s\u00a0\u202f]*([^«»]{1,60}?)[\s\u00a0\u202f]*»/g, (m, t) => (t.trim().split(/\s+/).length <= 4 ? t : m));
  let out = regles(text);
  /* 28 déc. 2026 (Stéphane : « certains acquis », « deux ans » lus sans liaison, « deux anes ») : liaison en z obligatoire */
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
  out = majAccents(inversionsDites(out, voice));
  out = String(out).replace(/(?<![\p{L}])(deux|trois|certains|certaines|plusieurs|quelques)\s+(?=[aeiouyàâéèêîïôûœ])(?!(?:a|à|est|était|avait|ont|eut|fut)(?![\p{L}])|a-t-|est-)/giu, (m, d) => `${({ deux: 'deu', trois: 'troi', certains: 'certain', certaines: 'certaine', plusieurs: 'plusieur', quelques: 'quelque' })[d.toLowerCase()] || d} z`);
  out = String(out).replace(/(\d)[\s\u00a0\u202f]+([smlgthc])(['’])/g, '$1, $2$3');   /* 2 janv. 2027 (O1429) : « 305 s'écrit » était lu « 305 secondes » */
  const NB = '(?<![\\p{L}\\p{N}])', NA = '(?![\\p{L}\\p{N}])';
  const vo = pronOverrides(voice) || {};
  const keys = [...new Set([...Object.keys(PRON_COMMUNE), ...Object.keys(vo)])].sort((a, b) => b.length - a.length);
  keys.forEach((k) => {
    const right = Object.prototype.hasOwnProperty.call(vo, k) ? vo[k] : PRON_COMMUNE[k];
    if (right === '' || right === undefined) return;
    const pluriel = /\s/.test(k) ? '' : '(?:s|x)?';
    /* 1er janv. 2027 (Stéphane : « chef-d'œuvre » réglé dans l'atelier de prononciation, mais le f restait dit) : l'atelier écrit
       « oe » (chef-d'oeuvre) quand le texte écrit « œ » ; les deux se reconnaissent, comme l'apostrophe droite et la courbe */
    const souple = reEsc(k).replace(/oe|œ/gi, '(?:oe|œ)').replace(/ae|æ/gi, '(?:ae|æ)').replace(/['’]/g, "['’]");
    out = out.replace(new RegExp(`${NB}${souple}${pluriel}${NA}`, 'giu'), right);
  });
  return out.replace(/-t-(il|elle|on|ils|elles)(?![\p{L}])/giu, ' t$1').replace(/(?<![\p{L}])est-(il|elle|on|ils|elles)(?![\p{L}])/giu, 'èt$1');
}
window.MNEMO_PRON = { fix, charge };
})();
