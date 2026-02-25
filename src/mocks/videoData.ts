/**
 * Mock data pour la vidéo Super Admin
 */

export const adminProfile = {
  nom: "Admin",
  prenom: "Super",
  initials: "SA",
  role: "Administrateur Principal",
};

export const adminSidebarItems = [
  { id: "overview", label: "Vue d'ensemble", iconName: "LayoutGrid" },
  {
    id: "departements",
    label: "Gestionnaire Départements",
    iconName: "Building2",
  },
  { id: "chefs", label: "Chefs de Département", iconName: "UserCog" },
];

export const adminStats = [
  {
    label: "DÉPARTEMENTS ACTIFS",
    value: 6,
    icon: "🏛️",
    color: "#10b981",
    colorBg: "#ecfdf5",
  },
  {
    label: "TOTAL ÉTUDIANTS",
    value: 1247,
    icon: "🎓",
    color: "#3b82f6",
    colorBg: "#eff6ff",
  },
  {
    label: "FILIÈRES TOTAL",
    value: 18,
    icon: "📚",
    color: "#f97316",
    colorBg: "#fff7ed",
  },
  {
    label: "CHEFS DE DÉPT",
    value: 6,
    icon: "👥",
    color: "#a855f7",
    colorBg: "#faf5ff",
  },
];

export const adminAuditLogs = [
  {
    admin: "Super Admin",
    initials: "SA",
    action: "Ajout département",
    target: "Informatique",
    date: "25 Fév 2026 • 14:30",
    status: "RÉUSSI",
    statusColor: "#10b981",
  },
  {
    admin: "Super Admin",
    initials: "SA",
    action: "Assignation chef",
    target: "Dr. Kofi MENSAH",
    date: "25 Fév 2026 • 14:15",
    status: "RÉUSSI",
    statusColor: "#10b981",
  },
  {
    admin: "Système",
    initials: "SY",
    action: "Synchronisation",
    target: "Base de données",
    date: "25 Fév 2026 • 14:00",
    status: "ACTIF",
    statusColor: "#3b82f6",
  },
  {
    admin: "Super Admin",
    initials: "SA",
    action: "Modification filière",
    target: "GL — Génie Logiciel",
    date: "25 Fév 2026 • 13:45",
    status: "RÉUSSI",
    statusColor: "#10b981",
  },
];

export const adminDepartements = [
  {
    id: 1,
    nom: "Informatique",
    code: "INFO",
    filieres: 4,
    etudiants: 320,
    chef: "Dr. Kofi MENSAH",
    color: "#10b981",
  },
  {
    id: 2,
    nom: "Mathématiques",
    code: "MATH",
    filieres: 3,
    etudiants: 245,
    chef: "Prof. Amina DIALLO",
    color: "#3b82f6",
  },
  {
    id: 3,
    nom: "Physique",
    code: "PHY",
    filieres: 2,
    etudiants: 180,
    chef: "Dr. Yao KOUDOU",
    color: "#a855f7",
  },
  {
    id: 4,
    nom: "Chimie",
    code: "CHIM",
    filieres: 3,
    etudiants: 198,
    chef: "Prof. Aïcha BELLO",
    color: "#f97316",
  },
  {
    id: 5,
    nom: "Biologie",
    code: "BIO",
    filieres: 3,
    etudiants: 167,
    chef: "Dr. Fatou NDIAYE",
    color: "#ef4444",
  },
  {
    id: 6,
    nom: "Géologie",
    code: "GEO",
    filieres: 3,
    etudiants: 137,
    chef: "Prof. Moussa TRAORE",
    color: "#06b6d4",
  },
];

export const adminChefs = [
  {
    id: 1,
    nom: "MENSAH",
    prenom: "Kofi",
    email: "kofi.mensah@ifri.edu",
    departement: "Informatique",
    status: "Actif",
    initials: "KM",
    color: "#10b981",
  },
  {
    id: 2,
    nom: "DIALLO",
    prenom: "Amina",
    email: "amina.diallo@ifri.edu",
    departement: "Mathématiques",
    status: "Actif",
    initials: "AD",
    color: "#3b82f6",
  },
  {
    id: 3,
    nom: "KOUDOU",
    prenom: "Yao",
    email: "yao.koudou@ifri.edu",
    departement: "Physique",
    status: "Actif",
    initials: "YK",
    color: "#a855f7",
  },
  {
    id: 4,
    nom: "BELLO",
    prenom: "Aïcha",
    email: "aicha.bello@ifri.edu",
    departement: "Chimie",
    status: "Actif",
    initials: "AB",
    color: "#f97316",
  },
  {
    id: 5,
    nom: "NDIAYE",
    prenom: "Fatou",
    email: "fatou.ndiaye@ifri.edu",
    departement: "Biologie",
    status: "Actif",
    initials: "FN",
    color: "#ef4444",
  },
  {
    id: 6,
    nom: "TRAORE",
    prenom: "Moussa",
    email: "moussa.traore@ifri.edu",
    departement: "Géologie",
    status: "Actif",
    initials: "MT",
    color: "#06b6d4",
  },
];

/**
 * Mock data pour la vidéo Chef de Département
 */
export const chefProfile = {
  nom: "MENSAH",
  prenom: "Kofi",
  initials: "KM",
  departement: "Informatique",
  role: "Chef de Département",
};

export const chefSidebarItems = [
  { id: "overview", label: "Vue d'ensemble", iconName: "LayoutGrid" },
  { id: "filieres", label: "Gestion Filières", iconName: "ListTree" },
  { id: "import", label: "Import CSV - Notes", iconName: "FileText" },
  { id: "emploi-temps", label: "Emploi du Temps", iconName: "Calendar" },
];

export const chefStats = [
  {
    label: "FILIÈRES",
    value: 4,
    icon: "📂",
    color: "#10b981",
    colorBg: "#ecfdf5",
  },
  {
    label: "ÉTUDIANTS",
    value: 320,
    icon: "🎓",
    color: "#3b82f6",
    colorBg: "#eff6ff",
  },
  {
    label: "MATIÈRES",
    value: 24,
    icon: "📘",
    color: "#a855f7",
    colorBg: "#faf5ff",
  },
  {
    label: "ENSEIGNANTS",
    value: 12,
    icon: "👨‍🏫",
    color: "#f97316",
    colorBg: "#fff7ed",
  },
];

export const chefFilieres = [
  {
    id: 1,
    nom: "Génie Logiciel",
    code: "GL",
    cycle: "Licence",
    etudiants: 85,
    matieres: 8,
  },
  {
    id: 2,
    nom: "Réseaux & Télécoms",
    code: "RT",
    cycle: "Licence",
    etudiants: 72,
    matieres: 7,
  },
  {
    id: 3,
    nom: "Intelligence Artificielle",
    code: "IA",
    cycle: "Master",
    etudiants: 45,
    matieres: 6,
  },
  {
    id: 4,
    nom: "Cybersécurité",
    code: "CS",
    cycle: "Master",
    etudiants: 38,
    matieres: 5,
  },
];

export const chefImportHistory = [
  {
    id: 1,
    filename: "notes_GL_S2_2026.csv",
    filiere: "Génie Logiciel",
    date: "24 Fév 2026",
    rows: 85,
    status: "Succès",
    statusColor: "#10b981",
  },
  {
    id: 2,
    filename: "notes_RT_S2_2026.csv",
    filiere: "Réseaux & Télécoms",
    date: "24 Fév 2026",
    rows: 72,
    status: "Succès",
    statusColor: "#10b981",
  },
  {
    id: 3,
    filename: "notes_IA_S1_2026.csv",
    filiere: "Intelligence Artificielle",
    date: "23 Fév 2026",
    rows: 45,
    status: "Succès",
    statusColor: "#10b981",
  },
];

/**
 * Mock data pour la vidéo AI Showcase
 */
export const aiMockSummaryResult = {
  title: "Résumé : Algorithmes de Tri",
  content: `## Points Clés\n\n- **Tri par insertion** : O(n²) — efficace pour petites listes\n- **Tri fusion** : O(n log n) — diviser pour régner\n- **Tri rapide** : O(n log n) moyen — pivot aléatoire recommandé\n- **Tri par tas** : O(n log n) — utilise un tas binaire\n\n## Comparaisons\n\n| Algorithme | Meilleur | Moyen | Pire |\n|---|---|---|---|\n| Insertion | O(n) | O(n²) | O(n²) |\n| Fusion | O(n log n) | O(n log n) | O(n log n) |\n| Rapide | O(n log n) | O(n log n) | O(n²) |`,
};

export const aiMockQuiz = {
  questions: [
    {
      question: "Quelle est la complexité moyenne du tri rapide ?",
      options: ["O(n)", "O(n²)", "O(n log n)", "O(log n)"],
      correct: 2,
    },
    {
      question: "Quel algorithme utilise la technique 'diviser pour régner' ?",
      options: [
        "Tri par insertion",
        "Tri à bulles",
        "Tri fusion",
        "Tri par sélection",
      ],
      correct: 2,
    },
    {
      question: "Quelle structure de données utilise le tri par tas ?",
      options: ["Pile", "File", "Tas binaire", "Table de hachage"],
      correct: 2,
    },
  ],
  score: "3/3",
  percentage: 100,
};

export const aiMockPodcast = {
  title: "Podcast : Les Algorithmes de Tri",
  duration: "3:42",
  waveform: [
    0.3, 0.5, 0.8, 0.6, 0.9, 0.4, 0.7, 0.5, 0.8, 0.3, 0.6, 0.9, 0.4, 0.7, 0.5,
    0.8, 0.6, 0.3, 0.7, 0.5,
  ],
};

export const aiMockExercises = {
  title: "Exercices : Algorithmes de Tri",
  exercises: [
    {
      id: 1,
      question: "Implémentez le tri par insertion en Python.",
      type: "Code",
      difficulty: "Facile",
    },
    {
      id: 2,
      question: "Calculez la complexité spatiale du tri fusion.",
      type: "Analyse",
      difficulty: "Moyen",
    },
    {
      id: 3,
      question: "Comparez les performances du tri rapide et du tri par tas.",
      type: "Rédaction",
      difficulty: "Difficile",
    },
  ],
};

export const aiMockImage = {
  prompt: "Un schéma comparatif des algorithmes de tri avec complexités",
};

export const aiMockChat = [
  {
    role: "ai",
    content:
      "Bonjour ! Je suis votre Professeur IA. Comment puis-je vous aider ?",
  },
  {
    role: "user",
    content: "Explique-moi la différence entre le tri fusion et le tri rapide.",
  },
  {
    role: "ai",
    content:
      "Excellente question ! Les deux utilisent la technique 'diviser pour régner', mais différemment :\n\n**Tri fusion** : divise le tableau en deux moitiés, les trie récursivement, puis fusionne. Complexité O(n log n) garantie.\n\n**Tri rapide** : choisit un pivot, partitionne les éléments, puis trie chaque partition. Plus rapide en pratique mais O(n²) dans le pire cas.",
  },
];

/**
 * Mock data pour la vidéo Chat & Collaboration
 */
export const chatUser1 = {
  nom: "BAHOUN",
  prenom: "Octave",
  initials: "OB",
  color: "#10b981",
};

export const chatUser2 = {
  nom: "BIAOU",
  prenom: "Hanna",
  initials: "HB",
  color: "#3b82f6",
};

export const chatMessages = [
  {
    user: 1,
    content: "Salut Hanna ! Tu es prête pour la session de révision ?",
    time: "14:30",
  },
  {
    user: 2,
    content:
      "Salut Octave ! Oui, j'ai préparé les exercices sur les algorithmes de tri.",
    time: "14:31",
  },
  {
    user: 1,
    content:
      "Parfait ! On commence par le tri fusion ? J'ai trouvé un bon exo.",
    time: "14:32",
  },
  {
    user: 2,
    content: "D'accord ! Tu peux ouvrir l'éditeur de code ? On code ensemble.",
    time: "14:33",
  },
  { user: 1, content: "C'est parti ! 🚀", time: "14:34" },
];

export const chatCodeSnippet = {
  language: "python",
  title: "merge_sort.py",
  lines: [
    "def merge_sort(arr):",
    "    if len(arr) <= 1:",
    "        return arr",
    "",
    "    mid = len(arr) // 2",
    "    left = merge_sort(arr[:mid])",
    "    right = merge_sort(arr[mid:])",
    "",
    "    return merge(left, right)",
    "",
    "def merge(left, right):",
    "    result = []",
    "    i = j = 0",
    "    while i < len(left) and j < len(right):",
    "        if left[i] <= right[j]:",
    "            result.append(left[i])",
    "            i += 1",
    "        else:",
    "            result.append(right[j])",
    "            j += 1",
    "    result.extend(left[i:])",
    "    result.extend(right[j:])",
    "    return result",
  ],
};
