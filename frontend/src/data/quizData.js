export const quizData = {
  simple: [
    {
      id: 0,
      question: "Qu'est-ce que React ?",
      name: "quiz",
      options: [
        "Une bibliothèque JavaScript pour construire des interfaces utilisateur",
        "Un langage de programmation",
        "Un système d'exploitation",
        "Un navigateur web",
      ],
      answer:
        "Une bibliothèque JavaScript pour construire des interfaces utilisateur",
    },
    {
      id: 1,
      question: "Quel est l'objectif principal de React ?",
      name: "quiz",
      options: [
        "Gérer l'état des composants",
        "Rendre le HTML dynamique",
        "Faire des requêtes HTTP",
        "Styliser des applications",
      ],
      answer: "Rendre le HTML dynamique",
    },
    {
      id: 2,
      question: "Qu'est-ce qu'un composant en React ?",
      name: "quiz",
      options: [
        "Un bloc de code réutilisable",
        "Une base de données",
        "Un fichier CSS",
        "Un serveur web",
      ],
      answer: "Un bloc de code réutilisable",
    },
    {
      id: 3,
      question: "Comment créer un composant fonctionnel en React ?",
      name: "quiz",
      options: [
        "En utilisant la fonction component()",
        "En utilisant une fonction JavaScript",
        "En utilisant une classe",
        "En utilisant un objet",
      ],
      answer: "En utilisant une fonction JavaScript",
    },
    {
      id: 4,
      question: "Que sont les props en React ?",
      name: "quiz",
      options: [
        "Des propriétés pour passer des données aux composants",
        "Des propriétés CSS",
        "Des fonctions JavaScript",
        "Des variables globales",
      ],
      answer: "Des propriétés pour passer des données aux composants",
    },
    {
      id: 5,
      question: "Comment installer React dans un nouveau projet ?",
      name: "quiz",
      options: [
        "npm create react-app mon-app",
        "install react",
        "download react",
        "react new project",
      ],
      answer: "npm create react-app mon-app",
    },
    {
      id: 6,
      question: "Qu'est-ce que JSX ?",
      name: "quiz",
      options: [
        "Une extension de syntaxe pour JavaScript",
        "Un nouveau langage de programmation",
        "Un framework CSS",
        "Une base de données",
      ],
      answer: "Une extension de syntaxe pour JavaScript",
    },
    {
      id: 7,
      question: "Comment ajouter des commentaires en JSX ?",
      name: "quiz",
      options: [
        "{/* Commentaire */}",
        "// Commentaire",
        "<!-- Commentaire -->",
        "** Commentaire **",
      ],
      answer: "{/* Commentaire */}",
    },
    {
      id: 8,
      question: "Qu'est-ce que le state en React ?",
      name: "quiz",
      options: [
        "Un objet qui contient des données qui peuvent changer",
        "Une fonction pure",
        "Un composant React",
        "Une propriété en lecture seule",
      ],
      answer: "Un objet qui contient des données qui peuvent changer",
    },
    {
      id: 9,
      question: "Comment gérer les événements en React ?",
      name: "quiz",
      options: [
        "En utilisant onClick={handleClick}",
        "En utilisant onclick='handleClick'",
        "En utilisant onClick='handleClick()'",
        "En utilisant click={handleClick}",
      ],
      answer: "En utilisant onClick={handleClick}",
    },
  ],
difficult: [
    {
      id: 10,
      question:
        "Quelle méthode du cycle de vie est appelée après le montage d’un composant React ?",
      name: "quiz",
      options: [
        "componentDidMount",
        "componentWillUnmount",
        "render",
        "shouldComponentUpdate",
      ],
      answer: "componentDidMount",
    },
    {
      id: 11,
      question:
        "Quelle est la principale différence entre a tague <React.Fragment> et <div> ?",
      name: "quiz",
      options: [
        "Fragment n'ajoute pas de nœud supplémentaire au DOM",
        "div est un composant React, Fragment ne l'est pas",
        "Fragment ne peut pas avoir d'attributs, div peut en avoir",
        "Il n'y a pas de différence",
      ],
      answer: "Fragment n'ajoute pas de nœud supplémentaire au DOM",
    },
    {
      id: 12,
      question:
        "Comment peut-on optimiser les performances d'une liste d'éléments dans React ?",
      name: "quiz",
      options: [
        "En utilisant des clés uniques",
        "En évitant les fonctions inline dans le render",
        "En utilisant React.memo pour la mémorisation",
        "Toutes les réponses ci-dessus",
      ],
      answer: "Toutes les réponses ci-dessus",
    },
    {
      id: 13,
      question:
        "Quel hook permet d'exécuter une fonction après le rendu du composant ?",
      name: "quiz",
      options: ["useEffect", "useLayoutEffect", "useCallback", "useMemo"],
      answer: "useEffect",
    },
    {
      id: 14,
      question:
        "Quelle est la fonction principale de Redux dans une application React ?",
      name: "quiz",
      options: [
        "Gérer l'état global de l'application",
        "Rendre les composants",
        "Gérer le routage",
        "Appliquer des styles",
      ],
      answer: "Gérer l'état global de l'application",
    },
    {
      id: 15,
      question:
        "Comment appelle-t-on le processus qui consiste à transformer un composant en une version optimisée pour la performance ?",
      name: "quiz",
      options: [
        "La réconciliation",
        "Le rendu conditionnel",
        "Le lazy loading",
        "Le code splitting",
      ],
      answer: "La réconciliation",
    },
    {
      id: 16,
      question:
        "Quel est l'avantage principal de l'utilisation de TypeScript avec React ?",
      name: "quiz",
      options: [
        "Une meilleure vérification des types et une autocomplétion améliorée",
        "Une augmentation significative des performances",
        "Une réduction de la taille du bundle",
        "Un meilleur support pour les animations",
      ],
      answer:
        "Une meilleure vérification des types et une autocomplétion améliorée",
    },
    {
      id: 17,
      question:
        "Quelle méthode est utilisée pour empêcher le comportement par défaut d'un événement dans React ?",
      name: "quiz",
      options: [
        "event.preventDefault()",
        "event.stopPropagation()",
        "return false",
        "Toutes les réponses ci-dessus",
      ],
      answer: "event.preventDefault()",
    },
    {
      id: 18,
      question: "Quel est le but de la méthode shouldComponentUpdate ?",
      name: "quiz",
      options: [
        "Optimiser les performances en évitant des rendus inutiles",
        "Forcer le composant à se re-rendre à chaque mise à jour",
        "Gérer le nettoyage des ressources",
        "Synchroniser l'état avec le stockage local",
      ],
      answer: "Optimiser les performances en évitant des rendus inutiles",
    },
    {
      id: 19,
      question:
        "Comment peut-on partager des données entre des composants qui ne sont pas directement liés ?",
      name: "quiz",
      options: [
        "En utilisant le Context API",
        "En utilisant des props",
        "En utilisant des événements personnalisés",
        "Toutes les réponses ci-dessus",
      ],
      answer: "En utilisant le Context API",
    },
  ],
};
