// Gestion du formulaire de contact
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const prenom = document.getElementById("prenom").value;
    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;

    // Message de confirmation
    const message = `Merci ${prenom} ${nom}, votre message a bien été envoyé.`;
    document.getElementById("messageConfirmation").textContent = message;

    // Réinitialisation du formulaire
    this.reset();
});
