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
