// Récupérer le sélecteur .about, tous les sélecteurs .tab-btn et .content
// Ecouter l'évènement 'click' sur .about

// Récupérer la valeur de l'id de l'élément courant avec e.target.dataset.id
// voir tuto https://codepen.io/dizakids/pen/WNNVLEz

// si id

// supprimer .active sur les autres boutons

// le btn courant devient .active

// supprimer .active sur les autres contenus

// récupérer le contenu courant grâce à l'id


// ajouter .active au contenu courant

const el1 = document.querySelector(".about");
const el2 = document.querySelectorAll(".tab-btn");
const el3 = document.querySelectorAll(".content");

el1.addEventListener("click", function (event) {
  el2.forEach(function (element) { element.classList.remove("active"); });
  event.target.classList.add("active");

  el3.forEach(function (element) { element.classList.remove("active"); });
  document.getElementById(event.target.dataset.id).classList.add("active");
});

