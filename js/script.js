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

const boutonMenu=document.querySelector(".bouton-menu");
const menuPrincipal=document.querySelector("#menu-principal");
 if(boutonMenu && menuPrincipal){
  boutonMenu.addEventListener("click",() =>{
 const estOuvert=menuPrincipal.classList.toggle('ouvert');
boutonMenu.setAttribute('arial-expanded', String(estOuvert))
boutonMenu.setAttribute('aria-label', estOuvert ? "fermer le menu" : "ouvrir le menu" )
  })
 }
  
 








/*const burger = document.querySelector(".burger");
co menu = document.getElementById("menu-principal");

burger.addEventListener("click", function () {
  const estOuvert = menu.classList.toggle("ouvert");
  burger.setAttribute("aria-expanded", estOuvert);
});*/

// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====
