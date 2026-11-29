JOSEPH CULTE STUDIO PRO — VERSION 3
Conçu par Joseph Monsemvula

UTILISATION SUR PC
1. Décompresse le ZIP.
2. Ouvre le dossier dans VS Code.
3. Dans le terminal, exécute : python -m http.server 8000
4. Ouvre http://localhost:8000 dans Chrome ou Edge.

UTILISATION SUR ANDROID
1. Héberge le dossier sur un site HTTPS (par exemple GitHub Pages).
2. Ouvre le lien dans Chrome sur le téléphone.
3. Menu ⋮ > Installer l'application ou Ajouter à l'écran d'accueil.
4. L'application apparaît avec son logo Joseph Culte Studio.
Le navigateur mobile ouvrira le sélecteur de fichiers/galerie lorsque tu touches les boutons Vidéos, Photos ou Sons.

NOUVEAUTÉS
- Les boutons d'importation ouvrent directement le sélecteur de galerie/fichiers.
- Sélection multiple des vidéos, photos et sons.
- Zone d'ajout par clic ou glisser-déposer.
- Les médias importés sont stockés localement dans IndexedDB et restaurés à la réouverture, tant que les données du site ne sont pas effacées.
- Les médias arrivent dans la bibliothèque, pas automatiquement sur la timeline.
- Bouton « Ajouter à la timeline » ou glisser-déposer vers la piste voulue.
- Déplacement manuel des éléments entre pistes et sur la timeline.
- Pistes vidéo, superposition, texte, audio original, musique et effets.
- Interface responsive ordinateur et téléphone, logo de l'application inclus.

À SAVOIR
Ce paquet est une PWA installable, pas un fichier APK Android natif. Pour générer un APK signé et installable directement, il faudra emballer le projet avec Capacitor ou Android Studio et générer une clé de signature.
Le moteur d'export web reste limité : il ne réalise pas encore un rendu professionnel complet de toutes les pistes, effets et transitions. Un moteur natif FFmpeg sera nécessaire pour atteindre une parité réelle avec CapCut.
