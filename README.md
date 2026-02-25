# 🎬 AcademiX — Vidéo de Présentation

Vidéo de présentation professionnelle de la plateforme AcademiX, générée avec **Remotion**.

## 📂 Structure du projet

```
video/
├── src/
│   ├── compositions/
│   │   └── AcademiXVideo.tsx      # Composition principale (orchestre les scènes)
│   ├── scenes/
│   │   ├── IntroScene.tsx          # Logo + nom projet (5s)
│   │   ├── PresentationScene.tsx   # Description + features (15s)
│   │   ├── NavigationScene.tsx     # Sidebar animée (10s)
│   │   ├── DashboardScene.tsx      # Stats + graphique (10s)
│   │   ├── NotesScene.tsx          # Tableau de notes (10s)
│   │   ├── EmploiTempsScene.tsx    # Grille emploi du temps (10s)
│   │   ├── SessionsScene.tsx       # Co-working sessions (10s)
│   │   ├── AIRevisionScene.tsx     # Outils IA + Chat IA (12s)
│   │   ├── ProfilScene.tsx         # Profil étudiant (8s)
│   │   └── OutroScene.tsx          # Merci + équipe + contact (10s)
│   ├── mocks/
│   │   └── studentData.ts          # Données mockées (notes, profil, etc.)
│   ├── utils/
│   │   ├── animations.ts           # Helpers d'animation (fade, slide, counter)
│   │   └── theme.ts                # Design tokens (couleurs, polices)
│   ├── assets/                     # Assets additionnels
│   ├── Root.tsx                    # Point d'entrée Remotion
│   ├── index.ts                   # Register root
│   └── index.css                  # Tailwind CSS
├── public/
│   ├── logo.svg                   # Logo AcademiX (clair)
│   ├── logo-dark.svg              # Logo AcademiX (sombre)
│   └── favicon.svg                # Favicon
├── render.sh                      # Script de rendu automatisé
├── remotion.config.ts             # Config Remotion + Tailwind
└── package.json
```

## 🚀 Commandes

### Prévisualiser dans le Studio

```bash
npm run dev
# ou
npx remotion studio
```

### Générer le rendu final (MP4)

```bash
# Avec le script
./render.sh

# Manuellement
npx remotion render src/index.ts AcademiXVideo out/academix-presentation.mp4 --codec=h264
```

## ⏱️ Timeline de la vidéo

| #   | Scène               | Durée | Description                         |
| --- | ------------------- | ----- | ----------------------------------- |
| 1   | **Intro**           | 5s    | Logo AcademiX + animation particles |
| 2   | **Présentation**    | 15s   | Typewriter + 4 feature cards        |
| 3   | **Navigation**      | 10s   | Sidebar + curseur simulé            |
| 4   | **Dashboard**       | 10s   | Stats animées + graphique SVG       |
| 5   | **Notes**           | 10s   | Tableau de notes progressif         |
| 6   | **Emploi du Temps** | 10s   | Grille semaine colorée              |
| 7   | **Sessions**        | 10s   | Cards co-working + progress bars    |
| 8   | **AI Revision**     | 12s   | 6 outils IA + chat Prof IA simulé   |
| 9   | **Profil**          | 8s    | Avatar + infos personnelles         |
| 10  | **Outro**           | 10s   | Équipe + tech stack + URL           |

**Durée totale** : ~95.5 secondes (avec transitions)

## 🎨 Personnalisation

### Modifier les données mockées

Éditez `src/mocks/studentData.ts` pour changer :

- Les notes, la moyenne, les crédits
- L'emploi du temps
- Les sessions de co-working
- Le profil étudiant

### Modifier la durée des scènes

Éditez `src/compositions/AcademiXVideo.tsx` > objet `DURATIONS`.
N'oubliez pas de mettre à jour `TOTAL_DURATION` dans `Root.tsx`.

**Formule** :

```
TOTAL = somme(DURATIONS) - (nombre_transitions × TRANSITION_DURATION)
```

### Modifier les transitions

Dans `AcademiXVideo.tsx`, changez `fade()` ou `slide()` pour chaque transition.
Options disponibles : `fade`, `slide`, `wipe`, `flip`, `clockWipe`.

## 🔧 Paramètres vidéo

- **Résolution** : 1920×1080 (Full HD)
- **FPS** : 30
- **Codec** : H264
- **Format** : MP4

## 📦 Dépendances clés

- `remotion` — Framework vidéo React
- `@remotion/transitions` — Transitions entre scènes
- `@remotion/tailwind-v4` — Support Tailwind CSS
- `lucide-react` — Icônes (optionnel, emojis utilisés par défaut)
