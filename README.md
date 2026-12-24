# Salle de jeux

Des jeux de réflexion et de détente en français, pour tablette, téléphone et ordinateur. Une fois ajoutée à l'écran d'accueil, la page s'ouvre en plein écran comme une application, même sans connexion pour les images déjà vues.

## Mettre le site à jour

Le site est servi par GitHub Pages depuis la racine de ce dépôt. Les pages de jeux et `sw.js` sont fabriqués, il ne faut pas les modifier ici.

1. Modifier les jeux dans leur dossier de travail.
2. Lancer `python3 outils/importer.py <dossier des sources>`.
3. Lancer `node outils/test.cjs`, puis envoyer le résultat sur la branche publiée.

L'icône se modifie dans `icones/icone.svg`, puis `node outils/icones.cjs`.

## Origine des images et de la police

- Tableaux et photos d’objets : collection en accès libre (CC0) du Metropolitan Museum of Art. Le nom de chaque fichier est le numéro de l'œuvre dans la collection.
- Photos du puzzle : animaux d'iNaturalist (CC0) ; paysages et monuments d'Unsplash, sous [licence Unsplash](https://unsplash.com/license), qui n'est pas du domaine public. Les auteurs sont nommés dans `photos.js` et sous chaque image.
- Figures du solitaire : paquet `@letele/playing-cards`, licence CC0.
- Autres dessins : créés pour ces jeux.
- Police Fredoka : licence SIL Open Font, dans `polices/OFL.txt`.
