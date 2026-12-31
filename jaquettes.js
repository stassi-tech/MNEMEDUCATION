/* ======================================================================================
   JAQUETTES DE LIVRES ET AFFICHES DE FILMS (22 déc. 2026, demande de Stéphane)
   « Pour les livres, une espèce de jaquette : l'image de remplacement avec le titre sur la première de couverture, et
     le petit résumé sur la quatrième. Pour les films, une affiche avec une pellicule 35 mm et un synopsis. »
   Pourquoi : la plupart des œuvres récentes sont protégées (couvertures, illustrations, affiches). On montre donc une
   « édition Mneméducation » : une image libre (tableau ancien, photo sous licence libre), le titre, l'auteur et le
   résumé, dessinés par l'application elle-même. Le logo Mé dit clairement que ce n'est pas la couverture de l'éditeur.
   MNEMO_JAQUETTE({ type: 'Livre' | 'BD' | 'Film', titre, auteur, annee, img, leg, resume })  →  le HTML à poser (v2 : avec l'avis « simulation »).
   ====================================================================================== */
(function () {
  'use strict';
  /* v3 : les titres écrits *entre astérisques* dans les résumés passent en italique */
  const ital = (t) => esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  const esc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  /* une couleur de couverture tirée du titre : chaque livre a la sienne, toujours la même */
  const TEINTES = [['#7a2e2e', '#f3e3c3'], ['#1f4e6b', '#e9eef2'], ['#2f5d3a', '#eef3e6'], ['#5b3b70', '#f1e8f5'], ['#8a5a14', '#fbf1dc'], ['#263238', '#eceff1'], ['#7b3f22', '#f7ebe1']];
  const teinte = (t) => { let h = 0; for (const c of String(t)) h = (h * 31 + c.codePointAt(0)) >>> 0; return TEINTES[h % TEINTES.length]; };
  const CSS = `
.mj-livre{--c:#7a2e2e;--p:#f3e3c3;container-type:inline-size;width:100%;display:flex;align-items:stretch;justify-content:center;max-width:640px;margin:10px auto;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5));font-family:Georgia,'Times New Roman',serif}
.mj-livre .mj-dos,.mj-livre .mj-face{width:46%;aspect-ratio:2/3;box-sizing:border-box;background:var(--p);color:#2a2522;position:relative;overflow:hidden}
.mj-livre .mj-tranche{width:8%;background:var(--c);color:var(--p);writing-mode:vertical-rl;transform:rotate(180deg);display:flex;align-items:center;justify-content:space-between;padding:10px 0;font-size:.62rem;letter-spacing:.08em;text-transform:uppercase;box-shadow:inset 3px 0 6px rgba(0,0,0,.25),inset -3px 0 6px rgba(0,0,0,.25)}
.mj-livre .mj-face{border-radius:0 4px 4px 0;display:flex;flex-direction:column}
.mj-livre .mj-dos{border-radius:4px 0 0 4px;padding:9% 9% 7%;display:flex;flex-direction:column;font-size:clamp(7px,2.05cqw,13px);line-height:1.45}
.mj-face .mj-bandeau{background:var(--c);color:var(--p);padding:6% 8% 5%;text-align:center}
.mj-face .mj-auteur{font-size:clamp(7px,1.8cqw,11.5px);letter-spacing:.12em;text-transform:uppercase;opacity:.9}
.mj-face .mj-titre{font-size:clamp(11px,3.4cqw,22px);line-height:1.15;margin-top:4px;font-weight:bold}
.mj-face .mj-image{flex:1;background-size:cover;background-position:center;margin:6% 8%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)}
.mj-face .mj-pied,.mj-dos .mj-pied{display:flex;align-items:center;justify-content:space-between;padding:0 8% 6%;font-size:.62rem;letter-spacing:.06em;text-transform:uppercase;color:var(--c)}
.mj-dos .mj-pied{padding:0;margin-top:auto}
.mj-logo{display:inline-flex;align-items:center;justify-content:center;width:1.9em;height:1.9em;border-radius:4px;background:#26312b;color:#f4e9c8;font-weight:bold;font-size:.8rem;font-family:Georgia,serif;text-transform:none;letter-spacing:0}
.mj-dos .mj-resume{margin:0}
.mj-dos .mj-resume::first-letter{font-size:2.1em;float:left;line-height:.9;padding:3px 5px 0 0;color:var(--c);font-weight:bold}
.mj-dos .mj-credit{font-size:.6rem;font-style:italic;opacity:.75;margin:8% 0 4%}
.mj-dos .mj-trait{height:2px;background:var(--c);opacity:.5;margin:0 0 8%}
.mj-affiche{max-width:360px;margin:10px auto;background:#111;color:#f4ecd8;position:relative;padding:0 28px;font-family:'Arial Narrow','Helvetica Neue',Arial,sans-serif;filter:drop-shadow(0 6px 14px rgba(0,0,0,.55))}
.mj-affiche .mj-perfo{position:absolute;top:0;bottom:0;width:28px;background:repeating-linear-gradient(to bottom,#0b0b0b 0 6px,#d9ccb0 6px 15px,#0b0b0b 15px 22px);-webkit-mask:linear-gradient(to right,transparent 0 9px,#000 9px 19px,transparent 19px);mask:linear-gradient(to right,transparent 0 9px,#000 9px 19px,transparent 19px);z-index:2}
.mj-affiche .mj-perfo.g{left:0}.mj-affiche .mj-perfo.d{right:0}
.mj-affiche .mj-cadre{border-left:2px solid #2a2a2a;border-right:2px solid #2a2a2a;background:#161616}
.mj-affiche .mj-image{aspect-ratio:4/5;background-size:cover;background-position:center;position:relative}
.mj-affiche .mj-image::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,0) 45%,rgba(17,17,17,.95))}
.mj-affiche .mj-haut{position:absolute;top:10px;left:0;right:0;text-align:center;font-size:.66rem;letter-spacing:.3em;text-transform:uppercase;color:#f4ecd8;text-shadow:0 1px 3px #000;z-index:1}
.mj-affiche .mj-titre{margin-top:-3.2em;position:relative;z-index:1;text-align:center;font-size:1.9rem;line-height:1;font-weight:bold;text-transform:uppercase;letter-spacing:.02em;padding:0 10px;color:#fff6dc;text-shadow:0 2px 8px #000}
.mj-affiche .mj-real{position:relative;z-index:1;text-align:center;font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;margin:8px 0 10px;color:#e2c97f}
.mj-affiche .mj-syno{position:relative;z-index:1;font-family:Georgia,serif;font-size:.8rem;line-height:1.45;padding:0 16px 10px;text-align:justify;color:#ddd3bd}
.mj-affiche .mj-bas{display:flex;align-items:center;justify-content:space-between;padding:8px 16px 12px;border-top:1px solid #333;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;color:#a99f88}
.mj-bloc{width:100%;align-self:stretch}
.mj-bloc p.mj-avis{max-width:560px;margin:2px auto 8px !important;text-align:center;font-family:Arial,sans-serif;font-size:.74rem;font-style:italic;color:#6b6457;line-height:1.35}
.mj-affiche .mj-credit{font-family:Georgia,serif;font-style:italic;text-transform:none;letter-spacing:0;max-width:70%}
`;
  function style() {
    if (document.getElementById('mnemo-jaquettes-style')) return;
    const st = document.createElement('style'); st.id = 'mnemo-jaquettes-style'; st.textContent = CSS; document.head.appendChild(st);
  }
  const src = (img) => String(img || '').replace(/\?width=\d+/, '?width=800');
  /* v4 (31 déc. 2026, Stéphane) : pour la question « Quelle œuvre raconte cette histoire ? », la jaquette « masquée » :
     le résumé sur la quatrième de couverture, la première de couverture vierge (un point d'interrogation) ; pour un film,
     l'affiche sans titre. La correction montre ensuite la jaquette entière. */
  function livreMasque(o) {
    const [c, p] = teinte(o.titre);
    return `<div class="mj-livre mj-masque" style="--c:${c};--p:${p}" role="img" aria-label="Une jaquette sans titre">
  <div class="mj-dos"><div class="mj-trait"></div><p class="mj-resume">${ital(o.resume)}</p>
    <div class="mj-pied"><span>Lire et voir</span><span class="mj-logo">Mé</span></div></div>
  <div class="mj-tranche"><span></span><span>?</span><span class="mj-logo" style="transform:rotate(90deg)">Mé</span></div>
  <div class="mj-face" style="display:flex;align-items:center;justify-content:center;background:var(--c)"><span style="font:bold clamp(40px,14cqw,110px) Georgia,serif;color:var(--p);opacity:.9">?</span></div>
</div>`;
  }
  function filmMasque(o) {
    return `<div class="mj-affiche mj-masque" role="img" aria-label="Une affiche sans titre"><span class="mj-perfo g"></span><span class="mj-perfo d"></span>
  <div class="mj-cadre"><div class="mj-image" style="background:#0d0d0d;display:flex;align-items:center;justify-content:center"><div class="mj-haut">Mneméducation présente</div><span style="font:bold 5rem Georgia,serif;color:#e2c97f;z-index:1">?</span></div>
    <p class="mj-syno" style="margin-top:10px">${ital(o.resume)}</p>
    <div class="mj-bas"><span class="mj-credit"></span><span class="mj-logo">Mé</span></div></div>
</div>`;
  }
  function livre(o) {
    const [c, p] = teinte(o.titre);
    return `<div class="mj-livre" style="--c:${c};--p:${p}" role="img" aria-label="${esc(`${o.titre}, ${o.auteur}`)}">
  <div class="mj-dos"><div class="mj-trait"></div><p class="mj-resume">${ital(o.resume)}</p>
    <p class="mj-credit">En couverture : ${esc(o.leg || '')}${o.leg ? ' (Wikimedia Commons)' : ''}</p>
    <div class="mj-pied"><span>Lire et voir</span><span class="mj-logo">Mé</span></div></div>
  <div class="mj-tranche"><span>${esc(o.auteur)}</span><span>${esc(o.titre)}</span><span class="mj-logo" style="transform:rotate(90deg)">Mé</span></div>
  <div class="mj-face"><div class="mj-bandeau"><div class="mj-auteur">${esc(o.auteur)}</div><div class="mj-titre">${esc(o.titre)}</div></div>
    <div class="mj-image" style="background-image:url('${esc(src(o.img))}')"></div>
    <div class="mj-pied"><span>${o.type === 'BD' ? 'Bande dessinée' : 'Roman'}${o.annee ? ` · ${esc(o.annee)}` : ''}</span><span class="mj-logo">Mé</span></div></div>
</div>`;
  }
  function film(o) {
    return `<div class="mj-affiche" role="img" aria-label="${esc(`${o.titre}, un film de ${o.auteur}`)}"><span class="mj-perfo g"></span><span class="mj-perfo d"></span>
  <div class="mj-cadre"><div class="mj-image" style="background-image:url('${esc(src(o.img))}')"><div class="mj-haut">Mneméducation présente</div></div>
    <div class="mj-titre">${esc(o.titre)}</div>
    <div class="mj-real">Un film de ${esc(o.auteur)}${o.annee ? ` · ${esc(o.annee)}` : ''}</div>
    <p class="mj-syno">${ital(o.resume)}</p>
    <div class="mj-bas"><span class="mj-credit">Image : ${esc(o.leg || '')}${o.leg ? ' (Wikimedia Commons)' : ''}</span><span class="mj-logo">Mé</span></div></div>
</div>`;
  }
  /* v2 (22 déc. 2026, Stéphane : « les gens vont nous écrire : où peut-on acheter ce livre ? ») : sous chaque jaquette ou
     affiche, une phrase dit clairement que c'est une simulation, qui n'existe pas dans le commerce. */
  const AVIS = {
    livre: 'Jaquette imaginée par Mneméducation pour présenter le livre : cette édition n\'existe pas dans le commerce.',
    film: 'Affiche imaginée par Mneméducation pour présenter le film : ce n\'est pas l\'affiche officielle.',
  };
  window.MNEMO_JAQUETTE = function (o) {
    style(); o = o || {};
    const film_ = o.type === 'Film';
    if (o.masque) return `<div class="mj-bloc">${film_ ? filmMasque(o) : livreMasque(o)}</div>`;
    return `<div class="mj-bloc">${film_ ? film(o) : livre(o)}<p class="mj-avis">${film_ ? AVIS.film : AVIS.livre}</p></div>`;
  };
}());
