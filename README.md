# 👤 React State Person – Profil avec Composant de Classe

Ce projet est une simple application React qui démontre l'utilisation des **composants basés sur des classes**, la **gestion d'état locale**, et le **cycle de vie des composants**. Il a été réalisé dans le cadre d'un exercice de contrôle pour apprendre à manipuler l'état et les événements dans React.

## 🚀 Fonctionnalités

- Affichage d’un **profil utilisateur** (nom, bio, image, profession)
- **Bouton toggle** pour afficher/masquer le profil
- **Compteur de temps** écoulé depuis le montage du composant
- Utilisation de `setInterval` et `componentDidMount` pour gérer le temps
- Composant écrit en **JavaScript avec React (sans TypeScript)**

## 🛠️ Technologies utilisées

- React (via `create-react-app`)
- JavaScript (ES6+)
- CSS de base

## 📦 Installation

1. Clone le dépôt :
   ```bash
   git clone https://github.com/mokas2017/chek_react-state-person.git
   cd chek_react-state-person
- Installe les dépendances :
npm install
- Démarre le serveur de développement :
npm start
📁 Structure du projetchek_react-state-person/
├── public/
├── src/
│   ├── App.js        # Composant principal basé sur une classe
│   ├── index.js      # Point d'entrée de l'application
│   └── App.css       # Styles de base
├── package.json
└── README.md
🧠 Concepts React abordés- Composants de classe (class App extends React.Component)
- Méthodes du cycle de vie (componentDidMount, componentWillUnmount)
- setState() pour la mise à jour de l’état
- setInterval() pour le suivi du temps
- Conditionnel d’affichage avec this.state.show
📸 AperçuLors du lancement, l’utilisateur peut cliquer sur un bouton pour afficher ou masquer le profil. Un compteur en bas de page indique le nombre de secondes écoulées depuis que le composant a été monté.
