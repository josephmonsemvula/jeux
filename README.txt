JOSEPH CULTE STUDIO PRO — VERSION MULTIPISTE
Conçu par Joseph Monsemvula

LANCEMENT
1. Décompresse le ZIP dans un dossier.
2. Ouvre le dossier dans Visual Studio Code.
3. Pour utiliser l'installation PWA et le mode hors ligne, lance un serveur local :
   - si Python est installé : ouvre le terminal dans ce dossier puis tape
     python -m http.server 8000
   - ouvre ensuite http://localhost:8000
4. Pour une simple démonstration, tu peux ouvrir index.html directement, mais l'installation et le cache hors ligne nécessitent localhost ou HTTPS.

FONCTIONS INCLUSES
- Modes manuel et automatique (organisation initiale modifiable).
- Bibliothèque vidéo, photo et audio.
- Timeline à cinq pistes : vidéo, superposition, texte, audio original, musique.
- Déplacement des clips par glisser-déposer entre les pistes.
- Découpage par début/fin, scission au curseur, duplication et suppression.
- Réglages de vitesse, rotation, opacité, luminosité, contraste et saturation.
- Ajout de titres, réglage de style et taille.
- Réglages du volume du son original et de la musique.
- Export local via MediaRecorder, résolution 720p/1080p selon navigateur.
- Interface responsive ordinateur/téléphone et cache PWA des fichiers de l'application.

LIMITES IMPORTANTES
Cette version est un éditeur web local avancé, pas encore un clone complet de CapCut.
Le rendu exporté est basé sur les capacités du navigateur et peut produire du WebM au lieu du MP4.
Le moteur actuel n'assemble pas encore parfaitement toutes les pistes de superposition (images, transitions avancées et mixage multipiste complexe) dans l'export final. L'interface et les réglages de ces pistes sont disponibles pour préparer le montage.
Pas de stabilisation professionnelle, IA de suppression du bruit, 4K garantie, keyframes ni bibliothèque d'effets avancés à ce stade.
Les médias ne sont pas intégrés dans la sauvegarde du projet : réimporte-les pour reprendre un projet après fermeture.

Pour une version de production réellement comparable à CapCut, il faudra emballer l'application dans Tauri/Electron avec FFmpeg local et un moteur audio/vidéo natif.
