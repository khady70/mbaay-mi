let abonnements = Number(localStorage.getItem("abonnements")) || 0;

const annonces = [
    { titre: "Semences de mil", desc: "Disponibles à Dakar" },
    { titre: "Engrais bio", desc: "Qualité certifiée" },
    { titre: "Formation agricole", desc: "En ligne et gratuite" }
];

const container = document.getElementById("annonces-container");

annonces.forEach(a => {
    const div = document.createElement("div");
    div.className = "annonce";
    div.innerHTML = `
        <h3>${a.titre}</h3>
        <p>${a.desc}</p>
        <button>S'abonner</button>
    `;

    div.querySelector("button").onclick = () => {
        abonnements++;
        localStorage.setItem("abonnements", abonnements);
        alert("Abonnement enregistré !");
    };

    container.appendChild(div);
});
