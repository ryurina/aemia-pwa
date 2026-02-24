<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'

const specialties = [
  {
    id: 'mf',
    name: 'Mathématiques Fondamentales',
    shortName: 'Math. Fond.',
    icon: '∑',
    color: 'blue',
    semesters: [
      {
        id: 'S5',
        name: 'Semestre 5',
        subjects: [
          {
            id: 'mf-s5-analyse-num',
            name: 'Analyse Numérique et Algorithmique',
            resources: [
              { id: 1, title: 'Cours Analyse Numérique et Algorithmique', type: 'Cours', url: '/resources/L3/MF/S5/analyse-numerique-algo/cours.pdf', description: 'Analyse numérique et algorithmique.' },
              { id: 2, title: 'TD Analyse Numérique et Algorithmique', type: 'TD', url: '/resources/L3/MF/S5/analyse-numerique-algo/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s5-algebre-appliquee',
            name: 'Algèbre Appliquée',
            resources: [
              { id: 3, title: 'Cours Algèbre Appliquée', type: 'Cours', url: '/resources/L3/MF/S5/algebre-appliquee/cours.pdf', description: 'Algèbre appliquée.' },
              { id: 4, title: 'TD Algèbre Appliquée', type: 'TD', url: '/resources/L3/MF/S5/algebre-appliquee/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s5-espace-metrique',
            name: 'Espace Métrique et Espace Vectoriel Normé',
            resources: [
              { id: 5, title: 'Cours Espace Métrique et EVN', type: 'Cours', url: '/resources/L3/MF/S5/espace-metrique-evn/cours.pdf', description: 'Espaces métriques et espaces vectoriels normés.' },
              { id: 6, title: 'TD Espace Métrique et EVN', type: 'TD', url: '/resources/L3/MF/S5/espace-metrique-evn/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s5-geo-affine-proj',
            name: 'Géométrie Affine et Projective',
            resources: [
              { id: 7, title: 'Cours Géométrie Affine et Projective', type: 'Cours', url: '/resources/L3/MF/S5/geo-affine-projective/cours.pdf', description: 'Géométries affines et projectives.' },
              { id: 8, title: 'TD Géométrie Affine et Projective', type: 'TD', url: '/resources/L3/MF/S5/geo-affine-projective/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s5-differentiabilite',
            name: 'Différentiabilité dans un Banach — Application',
            resources: [
              { id: 9, title: 'Cours Différentiabilité dans un Banach', type: 'Cours', url: '/resources/L3/MF/S5/differentiabilite-banach/cours.pdf', description: 'Différentiabilité dans un espace de Banach.' },
              { id: 10, title: 'TD Différentiabilité dans un Banach', type: 'TD', url: '/resources/L3/MF/S5/differentiabilite-banach/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s5-mesure-integration',
            name: 'Mesure et Intégration',
            resources: [
              { id: 11, title: 'Cours Mesure et Intégration', type: 'Cours', url: '/resources/L3/MF/S5/mesure-integration/cours.pdf', description: 'Théorie de la mesure et intégration.' },
              { id: 12, title: 'TD Mesure et Intégration', type: 'TD', url: '/resources/L3/MF/S5/mesure-integration/td.pdf', description: 'Travaux dirigés.' }
            ]
          }
        ]
      },
      {
        id: 'S6',
        name: 'Semestre 6',
        subjects: [
          {
            id: 'mf-s6-topologie',
            name: 'Topologie Générale et Espace Fonctionnel',
            resources: [
              { id: 13, title: 'Cours Topologie Générale', type: 'Cours', url: '/resources/L3/MF/S6/topologie-generale/cours.pdf', description: 'Topologie générale et espaces fonctionnels.' },
              { id: 14, title: 'TD Topologie Générale', type: 'TD', url: '/resources/L3/MF/S6/topologie-generale/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s6-integration-lp',
            name: 'Intégration (Espace Lᵖ et Représentation)',
            resources: [
              { id: 15, title: 'Cours Intégration Espace Lᵖ', type: 'Cours', url: '/resources/L3/MF/S6/integration-lp/cours.pdf', description: 'Intégration dans les espaces Lᵖ et représentation.' },
              { id: 16, title: 'TD Intégration Espace Lᵖ', type: 'TD', url: '/resources/L3/MF/S6/integration-lp/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s6-eq-diff',
            name: 'Équations Différentielles',
            resources: [
              { id: 17, title: 'Cours Équations Différentielles', type: 'Cours', url: '/resources/L3/MF/S6/eq-differentielles/cours.pdf', description: 'Équations différentielles.' },
              { id: 18, title: 'TD Équations Différentielles', type: 'TD', url: '/resources/L3/MF/S6/eq-differentielles/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s6-methode-iterative',
            name: 'Méthode Itérative et Introduction aux Éléments Finis',
            resources: [
              { id: 19, title: 'Cours Méthodes Itératives et Éléments Finis', type: 'Cours', url: '/resources/L3/MF/S6/methode-iterative-elements-finis/cours.pdf', description: 'Méthodes itératives et introduction aux éléments finis.' },
              { id: 20, title: 'TD Méthodes Itératives et Éléments Finis', type: 'TD', url: '/resources/L3/MF/S6/methode-iterative-elements-finis/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s6-modules-algebres',
            name: 'Modules et Algèbres Graduées',
            resources: [
              { id: 21, title: 'Cours Modules et Algèbres Graduées', type: 'Cours', url: '/resources/L3/MF/S6/modules-algebres-graduees/cours.pdf', description: 'Modules et algèbres graduées.' },
              { id: 22, title: 'TD Modules et Algèbres Graduées', type: 'TD', url: '/resources/L3/MF/S6/modules-algebres-graduees/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'mf-s6-geo-affine-proj',
            name: 'Géométries Affines et Projectives',
            resources: [
              { id: 23, title: 'Cours Géométries Affines et Projectives', type: 'Cours', url: '/resources/L3/MF/S6/geo-affine-projective/cours.pdf', description: 'Géométries affines et projectives.' },
              { id: 24, title: 'TD Géométries Affines et Projectives', type: 'TD', url: '/resources/L3/MF/S6/geo-affine-projective/td.pdf', description: 'Travaux dirigés.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'ma',
    name: 'Mathématiques Appliquées',
    shortName: 'Math. App.',
    icon: '∫',
    color: 'green',
    semesters: [
      {
        id: 'S5',
        name: 'Semestre 5',
        subjects: [
          {
            id: 'ma-s5-probabilite',
            name: 'Probabilité',
            resources: [
              { id: 1, title: 'Cours Probabilité', type: 'Cours', url: '/resources/L3/MA/S5/probabilite/cours.pdf', description: 'Théorie des probabilités.' },
              { id: 2, title: 'TD Probabilité', type: 'TD', url: '/resources/L3/MA/S5/probabilite/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-optimisation',
            name: 'Optimisation et Analyse Numérique',
            resources: [
              { id: 3, title: 'Cours Optimisation et Analyse Numérique', type: 'Cours', url: '/resources/L3/MA/S5/optimisation-analyse-num/cours.pdf', description: 'Optimisation et analyse numérique.' },
              { id: 4, title: 'TD Optimisation et Analyse Numérique', type: 'TD', url: '/resources/L3/MA/S5/optimisation-analyse-num/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-mecanique-lagrange',
            name: 'Mécanique de Lagrange',
            resources: [
              { id: 5, title: 'Cours Mécanique de Lagrange', type: 'Cours', url: '/resources/L3/MA/S5/mecanique-lagrange/cours.pdf', description: 'Mécanique lagrangienne.' },
              { id: 6, title: 'TD Mécanique de Lagrange', type: 'TD', url: '/resources/L3/MA/S5/mecanique-lagrange/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-algebre-appliquee',
            name: 'Algèbre Appliquée',
            resources: [
              { id: 7, title: 'Cours Algèbre Appliquée', type: 'Cours', url: '/resources/L3/MA/S5/algebre-appliquee/cours.pdf', description: 'Algèbre appliquée.' },
              { id: 8, title: 'TD Algèbre Appliquée', type: 'TD', url: '/resources/L3/MA/S5/algebre-appliquee/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-espace-metrique',
            name: 'Espace Métrique et Espace Vectoriel Normé',
            resources: [
              { id: 9, title: 'Cours Espace Métrique et EVN', type: 'Cours', url: '/resources/L3/MA/S5/espace-metrique-evn/cours.pdf', description: 'Espaces métriques et espaces vectoriels normés.' },
              { id: 10, title: 'TD Espace Métrique et EVN', type: 'TD', url: '/resources/L3/MA/S5/espace-metrique-evn/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-geo-affine-proj',
            name: 'Géométrie Affine et Projective',
            resources: [
              { id: 11, title: 'Cours Géométrie Affine et Projective', type: 'Cours', url: '/resources/L3/MA/S5/geo-affine-projective/cours.pdf', description: 'Géométries affines et projectives.' },
              { id: 12, title: 'TD Géométrie Affine et Projective', type: 'TD', url: '/resources/L3/MA/S5/geo-affine-projective/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-differentiabilite',
            name: 'Différentiabilité dans un Banach — Application',
            resources: [
              { id: 13, title: 'Cours Différentiabilité dans un Banach', type: 'Cours', url: '/resources/L3/MA/S5/differentiabilite-banach/cours.pdf', description: 'Différentiabilité dans un espace de Banach.' },
              { id: 14, title: 'TD Différentiabilité dans un Banach', type: 'TD', url: '/resources/L3/MA/S5/differentiabilite-banach/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s5-mesure-integration',
            name: 'Mesure et Intégration',
            resources: [
              { id: 15, title: 'Cours Mesure et Intégration', type: 'Cours', url: '/resources/L3/MA/S5/mesure-integration/cours.pdf', description: 'Théorie de la mesure et intégration.' },
              { id: 16, title: 'TD Mesure et Intégration', type: 'TD', url: '/resources/L3/MA/S5/mesure-integration/td.pdf', description: 'Travaux dirigés.' }
            ]
          }
        ]
      },
      {
        id: 'S6',
        name: 'Semestre 6',
        subjects: [
          {
            id: 'ma-s6-topologie',
            name: 'Topologie Générale et Espace Fonctionnel',
            resources: [
              { id: 17, title: 'Cours Topologie Générale', type: 'Cours', url: '/resources/L3/MA/S6/topologie-generale/cours.pdf', description: 'Topologie générale et espaces fonctionnels.' },
              { id: 18, title: 'TD Topologie Générale', type: 'TD', url: '/resources/L3/MA/S6/topologie-generale/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-integration-lp',
            name: 'Intégration (Espace Lᵖ et Représentation)',
            resources: [
              { id: 19, title: 'Cours Intégration Espace Lᵖ', type: 'Cours', url: '/resources/L3/MA/S6/integration-lp/cours.pdf', description: 'Intégration dans les espaces Lᵖ.' },
              { id: 20, title: 'TD Intégration Espace Lᵖ', type: 'TD', url: '/resources/L3/MA/S6/integration-lp/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-eq-diff',
            name: 'Équations Différentielles',
            resources: [
              { id: 21, title: 'Cours Équations Différentielles', type: 'Cours', url: '/resources/L3/MA/S6/eq-differentielles/cours.pdf', description: 'Équations différentielles.' },
              { id: 22, title: 'TD Équations Différentielles', type: 'TD', url: '/resources/L3/MA/S6/eq-differentielles/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-statistique',
            name: 'Statistique',
            resources: [
              { id: 23, title: 'Cours Statistique', type: 'Cours', url: '/resources/L3/MA/S6/statistique/cours.pdf', description: 'Statistique.' },
              { id: 24, title: 'TD Statistique', type: 'TD', url: '/resources/L3/MA/S6/statistique/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-combinatoire',
            name: 'Combinatoire',
            resources: [
              { id: 25, title: 'Cours Combinatoire', type: 'Cours', url: '/resources/L3/MA/S6/combinatoire/cours.pdf', description: 'Combinatoire.' },
              { id: 26, title: 'TD Combinatoire', type: 'TD', url: '/resources/L3/MA/S6/combinatoire/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-mecanique-hamilton',
            name: 'Mécanique de Hamilton et Applications',
            resources: [
              { id: 27, title: 'Cours Mécanique de Hamilton', type: 'Cours', url: '/resources/L3/MA/S6/mecanique-hamilton/cours.pdf', description: 'Mécanique hamiltonienne et applications.' },
              { id: 28, title: 'TD Mécanique de Hamilton', type: 'TD', url: '/resources/L3/MA/S6/mecanique-hamilton/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-modules-algebres',
            name: 'Modules et Algèbres Graduées & Anneaux',
            resources: [
              { id: 29, title: 'Cours Modules, Algèbres Graduées & Anneaux', type: 'Cours', url: '/resources/L3/MA/S6/modules-algebres-anneaux/cours.pdf', description: 'Modules, algèbres graduées et anneaux.' },
              { id: 30, title: 'TD Modules, Algèbres Graduées & Anneaux', type: 'TD', url: '/resources/L3/MA/S6/modules-algebres-anneaux/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'ma-s6-geo-affine-proj',
            name: 'Géométries Affines et Projectives',
            resources: [
              { id: 31, title: 'Cours Géométries Affines et Projectives', type: 'Cours', url: '/resources/L3/MA/S6/geo-affine-projective/cours.pdf', description: 'Géométries affines et projectives.' },
              { id: 32, title: 'TD Géométries Affines et Projectives', type: 'TD', url: '/resources/L3/MA/S6/geo-affine-projective/td.pdf', description: 'Travaux dirigés.' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'paac',
    name: 'Probabilités, Algèbre Algorithmique, Calcul Numérique et Statistique',
    shortName: 'PAAC',
    icon: 'π',
    color: 'purple',
    semesters: [
      {
        id: 'S5',
        name: 'Semestre 5',
        subjects: [
          {
            id: 'paac-s5-analyse-reelle',
            name: 'Analyse Réelle',
            resources: [
              { id: 1, title: 'Cours Analyse Réelle', type: 'Cours', url: '/resources/L3/PAAC/S5/analyse-reelle/cours.pdf', description: 'Analyse réelle.' },
              { id: 2, title: 'TD Analyse Réelle', type: 'TD', url: '/resources/L3/PAAC/S5/analyse-reelle/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s5-algebre-algo',
            name: 'Algèbre Algorithmique',
            resources: [
              { id: 3, title: 'Cours Algèbre Algorithmique', type: 'Cours', url: '/resources/L3/PAAC/S5/algebre-algorithmique/cours.pdf', description: 'Algèbre algorithmique.' },
              { id: 4, title: 'TD Algèbre Algorithmique', type: 'TD', url: '/resources/L3/PAAC/S5/algebre-algorithmique/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s5-probabilite',
            name: 'Probabilité',
            resources: [
              { id: 5, title: 'Cours Probabilité', type: 'Cours', url: '/resources/L3/PAAC/S5/probabilite/cours.pdf', description: 'Théorie des probabilités.' },
              { id: 6, title: 'TD Probabilité', type: 'TD', url: '/resources/L3/PAAC/S5/probabilite/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s5-integration',
            name: 'Intégration',
            resources: [
              { id: 7, title: 'Cours Intégration', type: 'Cours', url: '/resources/L3/PAAC/S5/integration/cours.pdf', description: 'Théorie de l\'intégration.' },
              { id: 8, title: 'TD Intégration', type: 'TD', url: '/resources/L3/PAAC/S5/integration/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s5-methode-numerique',
            name: 'Méthode Numérique',
            resources: [
              { id: 9, title: 'Cours Méthode Numérique', type: 'Cours', url: '/resources/L3/PAAC/S5/methode-numerique/cours.pdf', description: 'Méthodes numériques.' },
              { id: 10, title: 'TD Méthode Numérique', type: 'TD', url: '/resources/L3/PAAC/S5/methode-numerique/td.pdf', description: 'Travaux dirigés.' }
            ]
          }
        ]
      },
      {
        id: 'S6',
        name: 'Semestre 6',
        subjects: [
          {
            id: 'paac-s6-analyse-complexe',
            name: 'Analyse Complexe',
            resources: [
              { id: 11, title: 'Cours Analyse Complexe', type: 'Cours', url: '/resources/L3/PAAC/S6/analyse-complexe/cours.pdf', description: 'Analyse complexe.' },
              { id: 12, title: 'TD Analyse Complexe', type: 'TD', url: '/resources/L3/PAAC/S6/analyse-complexe/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s6-algebre-algo',
            name: 'Algèbre Algorithmique',
            resources: [
              { id: 13, title: 'Cours Algèbre Algorithmique', type: 'Cours', url: '/resources/L3/PAAC/S6/algebre-algorithmique/cours.pdf', description: 'Algèbre algorithmique avancée.' },
              { id: 14, title: 'TD Algèbre Algorithmique', type: 'TD', url: '/resources/L3/PAAC/S6/algebre-algorithmique/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s6-calcul-differentiel',
            name: 'Calcul Différentiel',
            resources: [
              { id: 15, title: 'Cours Calcul Différentiel', type: 'Cours', url: '/resources/L3/PAAC/S6/calcul-differentiel/cours.pdf', description: 'Calcul différentiel.' },
              { id: 16, title: 'TD Calcul Différentiel', type: 'TD', url: '/resources/L3/PAAC/S6/calcul-differentiel/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s6-statistique',
            name: 'Statistique',
            resources: [
              { id: 17, title: 'Cours Statistique', type: 'Cours', url: '/resources/L3/PAAC/S6/statistique/cours.pdf', description: 'Statistique.' },
              { id: 18, title: 'TD Statistique', type: 'TD', url: '/resources/L3/PAAC/S6/statistique/td.pdf', description: 'Travaux dirigés.' }
            ]
          },
          {
            id: 'paac-s6-methode-numerique',
            name: 'Méthode Numérique',
            resources: [
              { id: 19, title: 'Cours Méthode Numérique', type: 'Cours', url: '/resources/L3/PAAC/S6/methode-numerique/cours.pdf', description: 'Méthodes numériques avancées.' },
              { id: 20, title: 'TD Méthode Numérique', type: 'TD', url: '/resources/L3/PAAC/S6/methode-numerique/td.pdf', description: 'Travaux dirigés.' }
            ]
          }
        ]
      }
    ]
  }
]

const colorMap = {
  blue: {
    hero: 'from-blue-50 to-white dark:from-blue-950 dark:to-background',
    badge: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    border: 'border-blue-200 dark:border-blue-800',
    activeBorder: 'border-blue-500 dark:border-blue-400',
    activeTab: 'bg-blue-600 text-white shadow-md',
    bar: 'bg-blue-500',
    icon: 'text-blue-500',
    hover: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
    hoverIcon: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
    cardBtn: 'bg-blue-600 hover:bg-blue-700 text-white',
    specBorder: 'border-2 border-blue-400 dark:border-blue-600 bg-blue-600 text-white',
    specBorderInactive: 'border-2 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950',
  },
  green: {
    hero: 'from-green-50 to-white dark:from-green-950 dark:to-background',
    badge: 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300',
    border: 'border-green-200 dark:border-green-800',
    activeBorder: 'border-green-500 dark:border-green-400',
    activeTab: 'bg-green-600 text-white shadow-md',
    bar: 'bg-green-500',
    icon: 'text-green-500',
    hover: 'group-hover:text-green-600 dark:group-hover:text-green-400',
    hoverIcon: 'group-hover:text-green-600 dark:group-hover:text-green-400',
    cardBtn: 'bg-green-600 hover:bg-green-700 text-white',
    specBorder: 'border-2 border-green-400 dark:border-green-600 bg-green-600 text-white',
    specBorderInactive: 'border-2 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950',
  },
  purple: {
    hero: 'from-purple-50 to-white dark:from-purple-950 dark:to-background',
    badge: 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300',
    border: 'border-purple-200 dark:border-purple-800',
    activeBorder: 'border-purple-500 dark:border-purple-400',
    activeTab: 'bg-purple-600 text-white shadow-md',
    bar: 'bg-purple-500',
    icon: 'text-purple-500',
    hover: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    hoverIcon: 'group-hover:text-purple-600 dark:group-hover:text-purple-400',
    cardBtn: 'bg-purple-600 hover:bg-purple-700 text-white',
    specBorder: 'border-2 border-purple-400 dark:border-purple-600 bg-purple-600 text-white',
    specBorderInactive: 'border-2 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950',
  }
}

const activeSpecialty = ref(null)
const activeSemester = ref('S5')
const openSubject = ref(null)

const currentSpecialty = computed(() =>
  specialties.find(s => s.id === activeSpecialty.value)
)

const currentSemester = computed(() => {
  if (!currentSpecialty.value) return null
  return currentSpecialty.value.semesters.find(s => s.id === activeSemester.value)
})

const selectSpecialty = (id) => {
  activeSpecialty.value = id
  activeSemester.value = 'S5'
  openSubject.value = null
}

const toggleSubject = (id) => {
  openSubject.value = openSubject.value === id ? null : id
}

const typeColor = (type) => {
  return type === 'Cours'
    ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
    : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
}

const c = computed(() =>
  currentSpecialty.value ? colorMap[currentSpecialty.value.color] : null
)
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      :class="[
        'section bg-gradient-to-br transition-all duration-500',
        currentSpecialty ? colorMap[currentSpecialty.color].hero : 'from-purple-50 to-white dark:from-purple-950 dark:to-background'
      ]"
    >
      <div class="container-custom">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <RouterLink to="/resources" class="hover:text-primary-600 transition-colors">Ressources</RouterLink>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
          <span class="text-foreground font-medium">Licence 3</span>
          <template v-if="currentSpecialty">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
            <span class="text-foreground font-medium">{{ currentSpecialty.shortName }}</span>
          </template>
        </div>

        <div class="max-w-4xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
            🚀 L3
          </div>
          <h1 class="heading-1 mb-4">Licence 3</h1>
          <p class="text-lg text-muted-foreground">
            Choisissez votre spécialité pour accéder aux ressources correspondantes.
          </p>
        </div>
      </div>
    </section>

    <!-- Main content -->
    <section class="section -mt-8">
      <div class="container-custom max-w-5xl mx-auto">

        <!-- Warning -->
        <div class="flex items-start gap-3 bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 rounded-xl p-4 mb-10">
          <span class="text-xl flex-shrink-0 mt-0.5">⚠️</span>
          <p class="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
            <strong>Avertissement :</strong> Ces documents servent uniquement de support complémentaire aux cours magistraux et TD, mais ne les remplacent pas.
          </p>
        </div>

        <!-- Specialty selection -->
        <div class="mb-10">
          <h2 class="text-lg font-semibold text-center mb-6 text-muted-foreground uppercase tracking-wider text-sm">Choisissez votre spécialité</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              v-for="spec in specialties"
              :key="spec.id"
              @click="selectSpecialty(spec.id)"
              :class="[
                'relative rounded-xl p-5 text-left transition-all duration-200 group overflow-hidden',
                activeSpecialty === spec.id
                  ? `${colorMap[spec.color].cardBtn} shadow-lg scale-[1.02]`
                  : `bg-card border-2 ${colorMap[spec.color].border} hover:shadow-md hover:-translate-y-0.5`
              ]"
            >
              <!-- Accent bar top -->
              <div
                :class="[
                  'absolute top-0 left-0 right-0 h-1 transition-all',
                  activeSpecialty === spec.id ? 'bg-white/30' : colorMap[spec.color].bar
                ]"
              ></div>

              <div class="flex items-start gap-3 mt-1">
                <span
                  :class="[
                    'text-2xl font-bold font-mono flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg',
                    activeSpecialty === spec.id
                      ? 'bg-white/20 text-white'
                      : `${colorMap[spec.color].badge}`
                  ]"
                >
                  {{ spec.icon }}
                </span>
                <div>
                  <p
                    :class="[
                      'font-bold text-sm leading-tight',
                      activeSpecialty === spec.id ? 'text-white' : ''
                    ]"
                  >
                    {{ spec.shortName }}
                  </p>
                  <p
                    :class="[
                      'text-xs mt-1 leading-snug',
                      activeSpecialty === spec.id ? 'text-white/80' : 'text-muted-foreground'
                    ]"
                  >
                    {{ spec.name }}
                  </p>
                </div>
              </div>

              <!-- Check icon if active -->
              <div v-if="activeSpecialty === spec.id" class="absolute top-3 right-3">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        <!-- Content: shown once a specialty is selected -->
        <transition name="fade">
          <div v-if="currentSpecialty && c">

            <!-- Semester Tabs -->
            <div class="flex gap-3 mb-8">
              <button
                v-for="sem in currentSpecialty.semesters"
                :key="sem.id"
                @click="activeSemester = sem.id; openSubject = null"
                :class="[
                  'px-6 py-2.5 rounded-lg font-semibold text-sm transition-all',
                  activeSemester === sem.id
                    ? c.activeTab
                    : 'bg-card border border-border hover:bg-muted'
                ]"
              >
                {{ sem.name }}
              </button>
            </div>

            <!-- Subjects accordion -->
            <div class="space-y-3" v-if="currentSemester">
              <div
                v-for="subject in currentSemester.subjects"
                :key="subject.id"
                class="border border-border rounded-xl overflow-hidden"
              >
                <!-- Subject header -->
                <button
                  @click="toggleSubject(subject.id)"
                  class="w-full flex items-center justify-between px-5 py-4 bg-card hover:bg-muted transition-colors text-left"
                >
                  <div class="flex items-center gap-3">
                    <span :class="['text-lg', c.icon]">📖</span>
                    <span class="font-semibold text-sm">{{ subject.name }}</span>
                    <span class="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {{ subject.resources.length }} fichier{{ subject.resources.length > 1 ? 's' : '' }}
                    </span>
                  </div>
                  <svg
                    :class="['w-5 h-5 text-muted-foreground transition-transform duration-200 flex-shrink-0', openSubject === subject.id ? 'rotate-180' : '']"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <!-- Resources list -->
                <div v-if="openSubject === subject.id" class="border-t border-border divide-y divide-border">
                  <a
                    v-for="resource in subject.resources"
                    :key="resource.id"
                    :href="resource.url"
                    target="_blank"
                    class="flex items-center justify-between px-5 py-3 hover:bg-muted transition-colors group"
                  >
                    <div class="flex items-center gap-3">
                      <span class="text-2xl">📄</span>
                      <div>
                        <p :class="['font-medium text-sm transition-colors', c.hover]">
                          {{ resource.title }}
                        </p>
                        <p class="text-xs text-muted-foreground">{{ resource.description }}</p>
                      </div>
                    </div>
                    <div class="flex items-center gap-3 flex-shrink-0 ml-4">
                      <span :class="['px-2 py-1 rounded text-xs font-medium', typeColor(resource.type)]">
                        {{ resource.type }}
                      </span>
                      <svg :class="['w-4 h-4 text-muted-foreground transition-colors', c.hoverIcon]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </div>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </transition>

        <!-- Placeholder if nothing selected -->
        <div v-if="!activeSpecialty" class="text-center py-16 text-muted-foreground">
          <div class="text-5xl mb-4">👆</div>
          <p class="text-lg font-medium">Sélectionnez une spécialité ci-dessus pour voir les ressources.</p>
        </div>

        <!-- Navigate to other levels -->
        <div class="mt-16 pt-10 border-t border-border">
          <h3 class="text-sm font-semibold text-muted-foreground text-center mb-4 uppercase tracking-wider">Autres niveaux</h3>
          <div class="flex flex-wrap justify-center gap-4">
            <RouterLink to="/resources/L1"
              class="px-6 py-2.5 rounded-lg border-2 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950 font-semibold text-sm transition-all">
              🎓 Licence 1
            </RouterLink>
            <RouterLink to="/resources/L2"
              class="px-6 py-2.5 rounded-lg border-2 border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-950 font-semibold text-sm transition-all">
              📘 Licence 2
            </RouterLink>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
