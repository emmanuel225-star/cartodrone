// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====
function initialiserMenu() {
   const boutonMenu = document.querySelector(".bouton-menu");
   const menu = document.querySelector(".navigation-site");
   const boutonFermer =document.querySelector(".bouton-fermer");

if(boutonMenu === null || menu === null || boutonFermer === null){
    return;
};


function fermerMenu(){
    menu.classList.remove("est-ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
};

boutonFermer.addEventListener("click",()=>{
    constestOuvert = menu.classList.toggle("est-ouvert");
    boutonMenu.setAttribute("aria-expanded",String(estOuvert));
});


boutonMenu.addEventListener("click", ()=>{
    fermerMenu();

    boutonMenu.focus();
});

document.addEventListener("keydown",(evenement) => {
    if(evenement.key === "Escape" && menu.classList.contains("est-ouvert")){
        fermerMenu();
        boutonMenu.focus();
    }
});

}

initialiserMenu();

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====

