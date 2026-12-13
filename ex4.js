let p1 = {
    nom: "Souris",
    prix: 150
};

let p2 = p1;
p2.prix = 200;

console.log("prix p1 :", p1.prix); 
console.log("prix p2 :", p2.prix);

// 2/Explication :
// Explication : p2 et p1 utilisent(pointent) le même objet. Donc, si on change le prix avec p2
// le prix change aussi dans p1

let p3 = { ...p1 };
p3.prix = 300;

console.log("p1 :", p1); 
console.log("p2 :", p2);
console.log("p3 :", p3);

// Explication : Le spread operator cree une nouvelle copie de l'objet p1
// Donc, quand on change le prix de p3, cela ne change pas le prix de p1 et p2
// Resultat : p1 === p2 retourne true car les deux variables utilisent le meme objet
// p1 === p3 retourne false car p3 est un nouvel objet différent de p1
console.log(p1 === p2);
console.log(p1 === p3);