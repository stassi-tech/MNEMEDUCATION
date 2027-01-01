/* LE NUMÉRO DE VERSION DE MNEMÉDUCATION (22 déc. 2026, demande de Stéphane)
   Pourquoi : chaque application avait son propre numéro (v37, v64…), et il fallait savoir lequel avait changé.
   Désormais, un seul numéro pour tout le site : il augmente à chaque changement, quelle que soit l'application touchée,
   et c'est lui qu'on voit dans le bandeau de toutes les applications, du Super quiz et en bas du portail.
   Chaque page charge ce fichier avec « ?v= » suivi du même numéro : une nouvelle publication oblige donc le navigateur
   à le relire. (Les numéros propres à chaque application restent dans leurs fichiers, pour le service worker.) */
window.MNEMO_VERSION = 'Mé v258';

/* 31 déc. 2026 (Stéphane) : un lien « Test phonétique » dans le bandeau, à côté du numéro de version : une page pour écouter
   les inversions (« fait-il », « a-t-il »…) avec la voix des applis, sur le PC comme sur le smartphone. */
(function () {
  const src = (document.currentScript && document.currentScript.src) || '';
  const pose = () => {
    if (/\/phonetique\//.test(location.pathname) || document.getElementById('mnemo-lien-phonetique')) return;
    const badge = document.getElementById('global-version-badge') || document.getElementById('version') || document.getElementById('mnemo-version');
    if (!badge || !src) return;
    const a = document.createElement('a');
    a.id = 'mnemo-lien-phonetique'; a.href = new URL('phonetique/', src).href; a.textContent = 'Test phonétique';
    a.style.cssText = 'font-size:.75rem;color:#7a5530;text-decoration:underline;margin:0 8px;white-space:nowrap;';
    badge.parentNode.insertBefore(a, badge);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(pose, 300)); else setTimeout(pose, 300);
})();
/* 1er janv. 2027 (Stéphane, captures sur téléphone) : le lien « Test phonétique » débordait du bandeau ; masqué sur les petits écrans */
(function () { try { const s = document.createElement('style'); s.textContent = '@media (max-width:700px){#mnemo-lien-phonetique{display:none !important}}'; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();
