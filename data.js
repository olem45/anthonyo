// Fichier : data.js

// 1. Définition de la liste initiale des étudiants (manuel par code)
const initialStudents = [
    { id: 1001, nom: "Anthonyo", prenom: "Styve", age: 21, email: "lea.durand@univ.fr", classe: "M1 Data" },
    { id: 1002, nom: "Fils", prenom: "Marc", age: 23, email: "marc.fournier@univ.fr", classe: "L3 Réseau" },
    { id: 1003, nom: "Gabrielle", prenom: "Sofia", age: 20, email: "sofia.garcia@univ.fr", classe: "L2 Dev" }
];

// Variables globales partagées avec app.js
let students = [];
let nextId = 1;

/** Sauvegarde la liste actuelle des étudiants dans le localStorage. */
function saveStudents() {
    localStorage.setItem('studentsData', JSON.stringify(students));
}

/** Charge les étudiants depuis le localStorage, ou utilise les données initiales si vide. */
function loadStudents() {
    const storedStudents = localStorage.getItem('studentsData');

    if (storedStudents) {
        // Chargement des données de l'utilisateur
        students = JSON.parse(storedStudents);
        
        // Calcul du prochain ID basé sur le plus grand ID existant
        if (students.length > 0) {
            const maxId = Math.max(...students.map(s => s.id));
            nextId = maxId + 1;
        }
    } else {
        // Chargement de la liste manuelle initiale (première utilisation)
        students = initialStudents;
        
        // Calcul du prochain ID et sauvegarde immédiate de la liste initiale
        if (students.length > 0) {
            const maxId = Math.max(...students.map(s => s.id));
            nextId = maxId + 1;
            saveStudents(); 
        }
    }
}

// Exécuter le chargement au démarrage du script
loadStudents();
