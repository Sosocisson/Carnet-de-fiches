# Mes fiches

Carnet de fiches de cours pour iPad, iPhone et ordinateur : une matière par intercalaire, des fiches de révision dedans, avec titres, sommaire cliquable, encadrés, tableaux, dessins, export PDF et sauvegarde.

C'est une application web autonome : du HTML, du CSS et du JavaScript, sans serveur ni compte. Elle s'installe sur l'écran d'accueil comme une app et fonctionne hors connexion.

## Mettre en ligne sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `mes-fiches`).
2. Envoie tous les fichiers de ce dossier à la racine du dépôt. Tu peux glisser-déposer les fichiers dans *Add file › Upload files*, ou passer par `git push`.
3. Dans le dépôt : *Settings › Pages › Build and deployment*. Choisis *Deploy from a branch*, puis la branche `main` et le dossier `/ (root)`, puis *Save*.
4. Au bout d'une minute environ, l'appli est en ligne à l'adresse `https://<ton-pseudo>.github.io/mes-fiches/`.

## L'installer sur iPad ou iPhone

Ouvre l'adresse dans **Safari**, touche le bouton **Partager**, puis **Sur l'écran d'accueil**. L'appli s'ouvre alors en plein écran, sans barre Safari, et fonctionne hors connexion.

> Important : si tu l'utilises seulement dans un onglet Safari, Safari peut effacer les données d'un site qui n'a pas été ouvert depuis 7 jours. Installée sur l'écran d'accueil, l'appli n'est pas concernée. Dans tous les cas, exporte régulièrement une sauvegarde (*Réglages › Sauvegarde*).

## Où sont mes données ?

- Les fiches, les matières et les images sont enregistrées **dans le navigateur de l'appareil** (IndexedDB). Rien n'est envoyé sur GitHub ni ailleurs.
- Chaque appareil a son propre carnet. Pour passer d'un appareil à l'autre, utilise *Exporter* sur le premier et *Importer* sur le second. Le fichier peut transiter par iCloud Drive ou AirDrop.

## Lire, surligner, modifier

- Une fiche s'ouvre **en lecture**, comme une feuille de papier, sans barre d'outils.
- Sélectionne un passage : une petite bulle propose **5 surligneurs pastel** (et une croix pour retirer).
- Le bouton **Modifier** affiche les outils ; **Terminé** revient à la lecture.
- Coller ou glisser une **image** l'ajoute à la fiche (même depuis la lecture : la fiche passe en modification).
- L'œil **Se tester** cache les passages surlignés ; touche-les pour vérifier ta réponse.

## Écrire avec l'Apple Pencil

- En modification, le bouton « gribouillis » insère une **zone d'écriture** dans la fiche. Le stylet écrit (la pression règle l'épaisseur), le doigt fait défiler la page. Le bouton **Doigt** permet aussi d'écrire au doigt.
- Outils de la zone : stylo (5 encres, 3 épaisseurs), surligneur, gomme, fond lignes/carreaux/uni, agrandir, annuler.
- La zone grandit toute seule quand tu écris en bas.
- Tu peux aussi écrire directement dans le texte avec le Pencil : la fonction **Griffonner** (Scribble) de l'iPad transforme ton écriture en texte.

## Polices

Par défaut, les fiches utilisent l'écriture manuscrite **Edu AU VIC WA NT Hand**, incluse dans l'appli (elle marche hors connexion). *Réglages › Fiches* propose aussi :

- les polices Apple / système : SF Pro, SF Pro Rounded, New York, SF Mono, Avenir Next, etc. ;
- **n'importe quelle police Google Fonts** : tape son nom exact, par exemple `Inter` ou `Source Serif 4` ;
- **tes propres fichiers** `.ttf`, `.otf`, `.woff` ou `.woff2` : importe plusieurs graisses d'une même famille (par exemple `MaPolice-Regular.otf` et `MaPolice-Bold.otf`) et elles sont regroupées automatiquement. Ces polices restent sur l'appareil et marchent hors connexion.

## Intelligence artificielle (facultative)

L'IA sert à trois choses :

- mettre en page un texte copié sur internet ;
- lire la photo d'un cours ou d'un schéma ;
- retravailler un passage.

Elle utilise l'API de Claude (Anthropic) avec **ta propre clé**.

1. Crée une clé sur <https://console.anthropic.com/settings/keys>. C'est payant à l'usage : quelques centimes par fiche.
2. Colle-la dans *Réglages › Intelligence artificielle*.

La clé est stockée uniquement dans le navigateur de l'appareil. **Ne la mets jamais dans le code ni dans le dépôt GitHub** : un dépôt public est lisible par tout le monde.

Sans clé, tout le reste fonctionne. Un texte collé est simplement nettoyé et une photo est insérée telle quelle.

## Mettre à jour l'appli

Après avoir modifié des fichiers, change la ligne `const VERSION = 'mes-fiches-v3';` dans `sw.js` (`v2`, `v3`…). Les appareils récupèrent ainsi la nouvelle version.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Structure et styles |
| `app.js` | Toute la logique de l'appli |
| `sw.js` | Fonctionnement hors connexion |
| `manifest.webmanifest`, `icons/` | Installation sur l'écran d'accueil |
| `vendor/` | Bibliothèques incluses : DOMPurify (nettoyage du HTML collé), html2pdf.js (export PDF) et la police Edu Hand (`vendor/fonts`), avec leurs licences |
