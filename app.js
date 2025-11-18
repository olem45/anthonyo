// Fichier : app.js

// Les variables 'students', 'nextId', et les fonctions 'saveStudents()' sont disponibles via data.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('studentForm');
    const tableBody = document.getElementById('studentTable').getElementsByTagName('tbody')[0];
    const submitButton = document.getElementById('submitButton');
    const studentIdField = document.getElementById('studentId');

    // --- Fonction d'ajout/modification ---
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Récupération des valeurs du formulaire
        const nom = document.getElementById('nom').value;
        const prenom = document.getElementById('prenom').value;
        const age = document.getElementById('age').value;
        const email = document.getElementById('email').value;
        const classe = document.getElementById('classe').value;
        const studentId = studentIdField.value;

        if (studentId) {
            // MODE MODIFICATION
            const idToUpdate = parseInt(studentId);
            const index = students.findIndex(s => s.id === idToUpdate);
            if (index !== -1) {
                students[index] = { id: idToUpdate, nom, prenom, age, email, classe };
            }
            submitButton.textContent = 'Ajouter à la Liste';
            studentIdField.value = ''; // Réinitialiser l'ID caché
        } else {
            // MODE AJOUT
            const newStudent = { id: nextId++, nom, prenom, age, email, classe };
            students.push(newStudent);
        }

        saveStudents(); // Sauvegarde des modifications dans localStorage
        renderTable(); // Mise à jour de l'affichage
        form.reset(); // Vider le formulaire
    });

    // --- Fonction de suppression (accessible globalement pour les boutons) ---
    window.deleteStudent = function(id) {
        if (confirm("Êtes-vous sûr de vouloir supprimer cet étudiant ?")) {
            students = students.filter(student => student.id !== id);
            saveStudents();
            renderTable();
        }
    };

    // --- Fonction de modification (chargement des données dans le formulaire) ---
    window.editStudent = function(id) {
        const student = students.find(s => s.id === id);
        if (student) {
            // Charger les données de l'étudiant dans les champs
            document.getElementById('nom').value = student.nom;
            document.getElementById('prenom').value = student.prenom;
            document.getElementById('age').value = student.age;
            document.getElementById('email').value = student.email;
            document.getElementById('classe').value = student.classe;

            // Préparer le formulaire pour la modification
            studentIdField.value = id;
            submitButton.textContent = 'Modifier l\'étudiant';

            // Monter en haut de la page pour le formulaire
            window.scrollTo(0, 0);
        }
    };

    // --- Fonction de rendu du tableau ---
    function renderTable() {
        tableBody.innerHTML = ''; // Vider le contenu précédent

        students.forEach(student => {
            const row = tableBody.insertRow();
            
            // Remplissage des cellules de données
            row.insertCell().textContent = student.nom;
            row.insertCell().textContent = student.prenom;
            row.insertCell().textContent = student.age;
            row.insertCell().textContent = student.email;
            row.insertCell().textContent = student.classe;

            // Cellule des actions (Boutons)
            const actionsCell = row.insertCell();

            // Bouton Modifier
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Modifier';
            editBtn.className = 'action-btn edit-btn';
            editBtn.onclick = () => window.editStudent(student.id); 
            actionsCell.appendChild(editBtn);

            // Bouton Supprimer
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Supprimer';
            deleteBtn.className = 'action-btn delete-btn';
            deleteBtn.onclick = () => window.deleteStudent(student.id);
            actionsCell.appendChild(deleteBtn);
        });
    }

    // Afficher le tableau au chargement (avec les données initiales ou persistantes)
    renderTable();
});
