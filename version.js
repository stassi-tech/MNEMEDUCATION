/* LE NUMÉRO DE VERSION DE MNEMÉDUCATION (22 déc. 2026, demande de Stéphane)
   Pourquoi : chaque application avait son propre numéro (v37, v64…), et il fallait savoir lequel avait changé.
   Désormais, un seul numéro pour tout le site : il augmente à chaque changement, quelle que soit l'application touchée,
   et c'est lui qu'on voit dans le bandeau de toutes les applications, du Super quiz et en bas du portail.
   Chaque page charge ce fichier avec « ?v= » suivi du même numéro : une nouvelle publication oblige donc le navigateur
   à le relire. (Les numéros propres à chaque application restent dans leurs fichiers, pour le service worker.) */
window.MNEMO_VERSION = 'Mé v144';
