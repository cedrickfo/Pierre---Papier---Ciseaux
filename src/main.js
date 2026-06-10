import './style.css'

const boutonPierre = document.querySelector("#pierre");
const boutonPapier = document.querySelector("#papier");
const boutonCiseaux = document.querySelector("#ciseaux");

const choixJoueur = document.querySelector("#choix-joueur");
const choixOrdinateur = document.querySelector("#choix-ordinateur");
const resultat = document.querySelector("#resultat");

// 1. On crée la fonction ici
function faireChoixOrdinateur() {
    const choixPossibles = ["Pierre", "Papier", "Ciseaux"];

    const nombreAleatoire = Math.floor(Math.random() * 3);

    return choixPossibles[nombreAleatoire];
}


function determinerResultat(joueur, ordinateur) {
    if (joueur === ordinateur) {
        return "Égalité";
    }

    else if (joueur === "Pierre" && ordinateur === "Ciseaux") {
        return "Tu as gagné";
    }

    else if (joueur === "Papier" && ordinateur === "Pierre") {
        return "Tu as gagné";
    }

    else if (joueur === "Ciseaux" && ordinateur === "Papier") {
        return "Tu as gagné";
    }

    else {
        return "Tu as perdu";
    }
}

boutonPierre.addEventListener("click", function () {
    const joueur = "Pierre";
    const ordinateur = faireChoixOrdinateur();
    const message = determinerResultat(joueur, ordinateur);

    choixJoueur.textContent = "Ton choix : " + joueur;
    choixOrdinateur.textContent = "Choix de l'ordinateur : " + ordinateur;
    resultat.textContent = "Résultat : " + message;
});

boutonPapier.addEventListener("click", function () {
    const joueur = "Papier";
    const ordinateur = faireChoixOrdinateur();
    const message = determinerResultat(joueur, ordinateur);

    choixJoueur.textContent = "Ton choix : " + joueur;
    choixOrdinateur.textContent = "Choix de l'ordinateur : " + ordinateur;
    resultat.textContent = "Résultat : " + message;
});

boutonCiseaux.addEventListener("click", function () {
    const joueur = "Ciseaux";
    const ordinateur = faireChoixOrdinateur();
    const message = determinerResultat(joueur, ordinateur);

    choixJoueur.textContent = "Ton choix : " + joueur;
    choixOrdinateur.textContent = "Choix de l'ordinateur : " + ordinateur;
    resultat.textContent = "Résultat : " + message;
});