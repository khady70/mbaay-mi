document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contactForm");
    const message = document.getElementById("confirmationMessage");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const prenom = document.getElementById("prenom").value;
        const nom = document.getElementById("nom").value;

        form.style.display = "none";

        message.textContent =
            "Merci " + prenom + " " + nom + ", votre message a été envoyé avec succès.";
        message.style.display = "block";

        const closeLink = document.createElement("a");
        closeLink.href = "#";
        closeLink.textContent = " Fermer";
        closeLink.style.cursor = "pointer";
        closeLink.style.textDecoration = "underline";
        closeLink.style.color = "#555";

        closeLink.addEventListener("click", function(event) {
            event.preventDefault();
            message.style.display = "none";
            form.style.display = "block";
            form.reset();
        });

        message.appendChild(closeLink);
    });

});
