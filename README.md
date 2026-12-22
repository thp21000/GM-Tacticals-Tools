# GM Tactical Tools — Site vitrine

Site indépendant de présentation des extensions Owlbear Rodeo de Quentin. Français / anglais, HTML/CSS/JS sans compilation ni dépendance externe.

## Mise en ligne

Dans **Settings → Pages**, sélectionner **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis Save. URL attendue : https://thp21000.github.io/GM-Tacticals-Tools/

Ce dépôt est exclusivement le site vitrine. Le fichier manifest.json est le manifeste de version du site, pas un manifeste d'extension Owlbear Rodeo. Ne pas l'utiliser pour installer la suite.

## Sources et maintenance

- [Tactical GM Suite](https://github.com/thp21000/Tactical-GM-Suite) — version documentée lors de la création : 0.6.147.
- [Calendar OBR](https://github.com/thp21000/Calendar-OBR) — extension autonome DEV.
- [Loot Tables for OBR](https://github.com/thp21000/loot-tables-for-OBR) — source du lien [Patreon](https://www.patreon.com/15711449/join).

Les illustrations et la démonstration de la page sont originales et illustratives, pas des captures réelles. Aucun tarif ou avantage Patreon non confirmé n'est annoncé. La vision native reste en stabilisation. La présentation de la suite compte 12 outils et modules, dont plusieurs regroupés dans l'interface.

Pour éditer la page : index.html contient les textes français et anglais (attributs data-fr et data-en), site.css le design, site.js les interactions. À chaque modification de main, incrémenter manifest.json. Tester les filtres, la langue, la démonstration, la copie d'URL et la navigation sur mobile et desktop.

Pour tester localement : `python -m http.server 8000`, puis ouvrir http://localhost:8000/.

## Pages des modules et visuels (1.0.02)

Les 12 pages bilingues se trouvent dans `modules/<nom>/index.html`, avec liens locaux depuis l’accueil. Les démonstrations HTML/SVG sont illustratives, pas des captures ni le moteur de l’extension. Le relief de la table, des pions et du dé repose sur des transformations CSS 3D, sans bibliothèque ni WebGL. Animation désactivable, respect de `prefers-reduced-motion`, arrêt hors écran. `motion.js` contient les interactions.

Les 14 fichiers `assets/` sont des copies exactes des visuels originaux : [Tactical GM Suite](https://github.com/thp21000/Tactical-GM-Suite/tree/b62805765f10ce8122f3f2819dd5c5270a96e36f) et [Loot Tables](https://github.com/thp21000/loot-tables-for-OBR/tree/f49e4d03fd585ba9cea2eb77c722348317f17c1e). Les pages concernées indiquent la source de chaque image. Les GIF de démonstration de Loot Tables autonome restent liés à la source, à ouvrir volontairement en raison de leur taille. Des captures réelles de Tactical GM Suite en salle Owlbear restent à ajouter.

## Catalogue détaillé des fonctions (1.0.03)

Les 12 pages de modules contiennent 220 entrées fonctionnelles éditoriales bilingues, réparties en catégories, avec un sommaire local et une section sur les limites. Ces entrées sont une synthèse des fonctionnalités documentées dans Tactical GM Suite 0.6.147 et non un inventaire automatique de tous les contrôles du code. Les compteurs de l’accueil correspondent aux entrées affichées. Les exemples et démonstrations restent illustratifs. Sources : [documentation de la suite au commit b628057](https://github.com/thp21000/Tactical-GM-Suite/tree/b62805765f10ce8122f3f2819dd5c5270a96e36f/docs).
