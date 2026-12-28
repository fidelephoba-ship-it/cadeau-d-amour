
/* =========================
   1. DIAPORAMA DES PHOTOS
========================= */

const photos = [
    "photo1.jpg",
    "photo2.jpg",
    "photo3.jpg",
    "photo4.jpg"
];

let index = 0;

function changerPhoto() {

    const fond = document.getElementById("fond");

    fond.style.backgroundImage =
        `url("${photos[index]}")`;

    index = (index + 1) % photos.length;
}

changerPhoto();

setInterval(changerPhoto, 5000);


/* =========================
   2. COEURS FLOTTANTS
========================= */

let animationCoeurs = null;

function creerCoeur() {

    const zone = document.getElementById("coeurs-flottants");

    const coeur = document.createElement("span");

    coeur.classList.add("coeur-flottant");

    const formes = [
        "❤️",
        "💕",
        "💖",
        "💗",
        "💘"
    ];

    coeur.textContent =
        formes[Math.floor(Math.random() * formes.length)];

    coeur.style.left =
        Math.random() * 100 + "vw";

    coeur.style.fontSize =
        (15 + Math.random() * 25) + "px";

    coeur.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    zone.appendChild(coeur);

    setTimeout(function() {
        coeur.remove();
    }, 8500);
}


/* =========================
   3. OUVERTURE DU CADEAU
========================= */

function ouvrirLettre() {

    // Cacher l'accueil
    document.getElementById("accueil").style.display = "none";

    // Afficher l'enveloppe
    const enveloppeContainer =
        document.getElementById("enveloppe");

    enveloppeContainer.style.display = "flex";

    // Lancer la musique
    const musique = document.getElementById("musique");

    musique.play().catch(function(erreur) {

        console.log(
            "La musique n'a pas démarré :",
            erreur
        );

    });

    // Ouvrir le rabat
    setTimeout(function() {

        document.querySelector(".enveloppe")
            .classList.add("ouverte");

    }, 1200);

    // Afficher la grande lettre
    setTimeout(function() {

        enveloppeContainer.style.display = "none";

        document.getElementById("lettre").style.display = "block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        // Démarrer les coeurs flottants
        if (animationCoeurs === null) {

            animationCoeurs = setInterval(
                creerCoeur,
                450
            );

        }

    }, 4500);
}


/* =========================
   4. SURPRISE FINALE
========================= */

function revelerSurprise() {

    const message =
        document.getElementById("message-secret");

    const bouton =
        document.getElementById("bouton-surprise");

    // Afficher le message secret
    message.classList.add("visible");

    // Cacher le bouton
    bouton.style.display = "none";

    // Faire défiler vers le message
    setTimeout(function() {

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);
}
