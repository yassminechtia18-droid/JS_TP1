let produit = { id: 1, nom: "Clavier", prix: 250, quantite: 2, categorie: "Informatique"};
produit.prix = 280;
produit.disponible = true;
produit.description = null;
delete produit.categorie;
console.log("Marque :", produit.marque); // undefined
// Affichage de la valeur d'une propriété qui n'existe pas dans l'objet
// Remarque : Lorsqu'une propriété n'est pas définie dans un objet JavaScript, son accès renvoie 'undefined' et ne provoque aucune erreur