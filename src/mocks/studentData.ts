/**
 * Données mockées pour la vidéo de présentation AcademiX.
 * Aucun appel API — tout est statique et prédéfini.
 *
 * Pour modifier les données affichées dans la vidéo,
 * modifiez simplement les objets ci-dessous.
 */

// ─── Profil étudiant ───
export const studentProfile = {
  nom: "Adéchina",
  prenom: "Sènan",
  matricule: "ETU002",
  email: "senan.adechina@ifri.edu",
  filiere: "Licence Informatique",
  departement: "Sciences et Technologies",
  semestre: "Semestre 2",
  annee: "2025-2026",
  avatar_initials: "SA",
};

// ─── Stats du dashboard ───
export const dashboardStats = {
  moyenne_generale: 15.72,
  objectif_moyenne: 14.0,
  position_classe: "3ème / 42",
  absences: 2,
  credits_ects: 48,
  total_credits: 60,
};

// ─── Évolution mensuelle ───
export const monthlyEvolution = [
  { month: "Jan", value: 14.8 },
  { month: "Fév", value: 15.2 },
  { month: "Mar", value: 14.5 },
  { month: "Avr", value: 15.9 },
  { month: "Mai", value: 16.1 },
  { month: "Jun", value: 15.7 },
];

// ─── Notes détaillées ───
export const studentNotes = [
  {
    id: 1,
    matiere: "Algorithmique Avancée",
    type_evaluation: "Examen Final",
    date: "2026-01-15",
    coefficient: 4,
    note: 16.5,
    note_max: 20,
  },
  {
    id: 2,
    matiere: "Base de Données",
    type_evaluation: "Contrôle Continu",
    date: "2026-01-20",
    coefficient: 3,
    note: 14.75,
    note_max: 20,
  },
  {
    id: 3,
    matiere: "Réseaux Informatiques",
    type_evaluation: "TP Noté",
    date: "2026-02-01",
    coefficient: 2,
    note: 17.0,
    note_max: 20,
  },
  {
    id: 4,
    matiere: "Analyse Mathématique",
    type_evaluation: "Examen Partiel",
    date: "2026-02-10",
    coefficient: 4,
    note: 15.25,
    note_max: 20,
  },
  {
    id: 5,
    matiere: "Anglais Technique",
    type_evaluation: "Oral",
    date: "2026-02-15",
    coefficient: 2,
    note: 18.0,
    note_max: 20,
  },
];

// ─── Emploi du temps ───
export const weekSchedule = [
  {
    id: 1,
    day: "Lundi",
    startTime: "08:00",
    endTime: "10:00",
    title: "Algorithmique Avancée",
    location: "Amphi A",
    type: "CM",
    prof: "Dr. Kérékou",
  },
  {
    id: 2,
    day: "Lundi",
    startTime: "10:30",
    endTime: "12:30",
    title: "Base de Données",
    location: "Salle TP3",
    type: "TP",
    prof: "M. Fassinou",
  },
  {
    id: 3,
    day: "Mardi",
    startTime: "08:00",
    endTime: "10:00",
    title: "Réseaux Informatiques",
    location: "Salle 201",
    type: "TD",
    prof: "Mme. Togbé",
  },
  {
    id: 4,
    day: "Mardi",
    startTime: "14:00",
    endTime: "16:00",
    title: "Analyse Mathématique",
    location: "Amphi B",
    type: "CM",
    prof: "Dr. Hounsa",
  },
  {
    id: 5,
    day: "Mercredi",
    startTime: "09:00",
    endTime: "11:00",
    title: "Anglais Technique",
    location: "Salle 108",
    type: "TD",
    prof: "Mrs. Johnson",
  },
  {
    id: 6,
    day: "Jeudi",
    startTime: "08:00",
    endTime: "12:00",
    title: "Projet Intégrateur",
    location: "Salle TP1",
    type: "TP",
    prof: "Dr. Kérékou",
  },
  {
    id: 7,
    day: "Vendredi",
    startTime: "08:00",
    endTime: "10:00",
    title: "Réseaux Informatiques",
    location: "Salle TP2",
    type: "TP",
    prof: "Mme. Togbé",
  },
];

// ─── Sessions de co-working ───
export const coworkingSessions = [
  {
    id: 1,
    titre: "Révision Algorithmique — Graphes",
    description: "Révision guidée pour l'examen final sur les algorithmes de graphes.",
    date: "2026-02-26T14:00:00",
    duree: 120,
    format: "video",
    max_participants: 10,
    participants_actuels: 7,
    createur: { nom: "Folarin", prenom: "Mourchid" },
    matiere: "Informatique",
  },
  {
    id: 2,
    titre: "Atelier SQL Avancé",
    description: "Pratique en live : jointures, sous-requêtes, optimisation.",
    date: "2026-02-27T09:00:00",
    duree: 90,
    format: "chat",
    max_participants: 15,
    participants_actuels: 11,
    createur: { nom: "Biaou", prenom: "Hanna" },
    matiere: "Informatique",
  },
  {
    id: 3,
    titre: "Exercices Analyse — Intégrales",
    description: "Série d'exercices progressifs sur les intégrales multiples.",
    date: "2026-02-28T16:00:00",
    duree: 60,
    format: "video",
    max_participants: 8,
    participants_actuels: 5,
    createur: { nom: "Bahoun", prenom: "Octave" },
    matiere: "Mathématiques",
  },
];

// ─── Outils IA ───
export const aiTools = [
  {
    id: "summary",
    title: "Résumez vos cours",
    description: "Transformez vos notes en fiches synthétiques intelligentes.",
    color: "from-blue-500 to-indigo-600",
    iconName: "FileText",
  },
  {
    id: "quiz",
    title: "Obtenez des quiz",
    description: "Mémorisez plus vite avec des QCM personnalisés sur vos PDF.",
    color: "from-emerald-500 to-teal-600",
    iconName: "ClipboardCheck",
  },
  {
    id: "podcast",
    title: "Podcasts IA",
    description: "Écoutez vos révisions en format audio immersif.",
    color: "from-rose-500 to-orange-600",
    iconName: "Headphones",
  },
  {
    id: "exercises",
    title: "Exercices",
    description: "Entraînez-vous avec des séries d'exercices progressifs.",
    color: "from-purple-500 to-pink-600",
    iconName: "Dumbbell",
  },
  {
    id: "image",
    title: "Visualisez en images",
    description: "Créez des schémas et des illustrations.",
    color: "from-amber-500 to-yellow-600",
    iconName: "Image",
  },
  {
    id: "prof",
    title: "Prof IA",
    description: "Posez toutes vos questions à votre tuteur personnel IA.",
    color: "from-indigo-600 to-purple-800",
    iconName: "Bot",
  },
];

// ─── Alerte ───
export const alertInfo = {
  active: false,
  titre: "Tout semble parfait",
  message:
    "Vous n'avez aucune alerte en cours. Continuez sur cette belle lancée !",
};

// ─── Navigation Sidebar ───
export const sidebarItems = [
  { id: "dashboard", label: "Dashboard", iconName: "LayoutGrid" },
  { id: "sessions", label: "Sessions", iconName: "GraduationCap" },
  { id: "notes", label: "Notes", iconName: "FileText" },
  { id: "emploi-temps", label: "Emploi du temps", iconName: "Calendar" },
  { id: "ai-revision", label: "AI Revision", iconName: "BrainCircuit" },
  { id: "profil", label: "Profil", iconName: "User" },
];
