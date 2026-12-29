# Memotrips — Notre voyage de noces

Petit jeu de conduite pour téléphone : on pilote un van « Just Married » sur une carte illustrée de la Nouvelle-Zélande, d'Auckland à Queenstown. Chaque étape atteinte ouvre un album de photos du voyage.

## Fonctionnalités

- Conduite au doigt ou au clavier, pilote automatique, klaxon, autoradio à 5 stations, ferry entre les deux îles.
- 12 étapes avec leurs photos, cœurs à ramasser, écran de fin.
- Nos 13 avis Google Maps en Nouvelle-Zélande, sous forme d'étoiles dorées sur la carte et dans l'album.
- Ajout de photos : la position GPS (EXIF) place chaque photo sur la carte et dans l'étape la plus proche. Les photos ajoutées restent dans le navigateur (IndexedDB).
- Diaporama plein écran avec zoom lent et la radio du van en fond.

## Lune de Route

Le dossier [`lune-de-route/`](lune-de-route/) contient l'application qui permet à d'autres couples de créer, jouer et partager leur propre voyage.

## Lancer en local

Le jeu est un site statique, sans compilation. Il faut le servir par HTTP (pas en ouvrant le fichier directement) :

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000.

## Structure

- `index.html` : tout le jeu (styles et script)
- `data.js` : carte, routes, décors
- `p/` : photos du voyage, `m/` : tuiles de la carte, `r/` : musiques de la radio
