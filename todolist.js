// Récupération des tâches depuis localStorage ou valeurs par défaut
let taches = JSON.parse(localStorage.getItem("taches")) || [
  { texte: "tache1", etat: "non-terminee" },
  { texte: "tache2", etat: "non-terminee" },
];

// Affichage initial
afficherTaches(taches);

// Ajouter une tâche
document.getElementById("btn").addEventListener("click", ajouterTache);
document.getElementById("input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") ajouterTache();
});

// Recherche / filtrage
document.getElementById("recherche").addEventListener("input", function () {
  const contenu = this.value.toLowerCase();
  const tachesFiltrees = taches.filter(tache => tache.texte.toLowerCase().includes(contenu));
  afficherTaches(tachesFiltrees);
});

// Fonction pour ajouter une tâche
function ajouterTache() {
  const input = document.getElementById("input");
  const texte = input.value.trim();
  if (!texte) return;

  taches.push({ texte: texte, etat: "non-terminee" });
  sauvegarderLocalStorage();
  afficherTaches(taches);
  input.value = "";
}

// Fonction pour afficher les tâches
function afficherTaches(listeTaches) {
  const liste = document.getElementById("liste");
  liste.innerHTML = "";

  listeTaches.forEach((tache, index) => {
    // Div texte
    const divTache = document.createElement("div");
    divTache.textContent = tache.texte;
    if (tache.etat === "terminee") divTache.classList.add("completed");

    // Bouton Terminer
    const btnTerminer = document.createElement("button");
    btnTerminer.textContent = "Terminer";
    btnTerminer.addEventListener("click", () => terminerTache(index));

    // Bouton Supprimer
    const btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.addEventListener("click", () => supprimerTache(index));

    liste.appendChild(divTache);
    liste.appendChild(btnTerminer);
    liste.appendChild(btnSupprimer);
  });

  compterTaches();
}

// Fonction pour terminer une tâche
function terminerTache(index) {
  taches[index].etat = "terminee";
  sauvegarderLocalStorage();
  afficherTaches(taches);
}

// Fonction pour supprimer une tâche
function supprimerTache(index) {
  taches.splice(index, 1);
  sauvegarderLocalStorage();
  afficherTaches(taches);
}

// Supprimer toutes les tâches
document.getElementById("supprimer-toutes").addEventListener("click", () => {
  taches = [];
  sauvegarderLocalStorage();
  afficherTaches(taches);
});

// Sauvegarder dans localStorage
function sauvegarderLocalStorage() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// Compter les tâches
function compterTaches() {
  const total = taches.length;
  const terminees = taches.filter(t => t.etat === "terminee").length;
  document.getElementById("total-taches").textContent = total;
  document.getElementById("taches-terminees").textContent = terminees;
}
