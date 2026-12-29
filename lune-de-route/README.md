# Lune de Route

Application web où chaque couple crée son voyage de noces, choisit ses avatars, puis conduit d'étape en étape sur une carte illustrée. Le nom est provisoire. C'est un prototype.

## Ce qu'on peut faire

- **Visiter en invité**, sans compte : cinq voyages exemples (Nouvelle-Zélande, Polynésie, Japon, Santorin, Bali), avec lieux, hôtels et restaurants. Aucune photo de personne.
- **Créer un voyage** : deux avatars 3D et un compagnon, un véhicule, une ambiance, jusqu'à 16 étapes avec photos.
- **Jouer** : conduite au doigt ou au clavier, pilote automatique, cœurs, cinq radios, passeport à tampons et badges.
- **Partager** : un code voyage, ou une page commune (voir les limites).

## Parcours

```mermaid
flowchart LR
  subgraph invite [Visiter en invité]
    A[Explorer] --> B[Fiche destination] --> C[Conduire] --> D[Fiche d'étape] --> E[Passeport]
  end
  subgraph creer [Créer son voyage]
    F[Nous] --> G[Véhicule] --> H[Destination] --> I[Étapes] --> J[Partage]
  end
  E -- donne envie de créer --> F
  B -. copier ce voyage .-> I
  J -- inspire un autre couple --> A
```

## Lancer en local

Site statique, sans compilation ni dépendance à installer. Depuis ce dossier :

```sh
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000. La police Fredoka vient de Google Fonts.

## Fichiers

- `index.html` : écrans et styles
- `app.js` : navigation, création, sauvegarde, partage
- `jeu.js` : le mini-jeu de conduite
- `carte.js` : génère la carte à partir d'un voyage
- `atelier.js` : moteur 3D (WebGL2) des avatars, véhicules et décors
- `donnees.js` : voyages exemples, ambiances, radios
- `i/` : décors, `p/` : paysages, `r/` : musiques

## Limites

- **Page commune** : elle utilise `window.claude` (base, comptes et fichiers des artifacts Claude). Hébergée ailleurs, l'application marche en mode invité, avec création, jeu et code voyage, mais sans publication. Il faudra un vrai serveur et de vrais comptes.
- **Sauvegarde** : voyages et photos restent dans le navigateur (localStorage et IndexedDB). Vider le navigateur les efface.
- **Photos « Nous »** : elles sont exclues de la publication et du code voyage.
- **Adresses** : relevées en décembre 2026, à vérifier avant de réserver.
- **Tests** : faits sur un téléphone simulé, pas sur un vrai.
