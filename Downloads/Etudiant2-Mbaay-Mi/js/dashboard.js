// Simulation du nombre d'abonnements
let abonnements = localStorage.getItem("abonnements");

if (!abonnements) {
    abonnements = 0;
}

document.getElementById("nbAbonnements").textContent = abonnements;
