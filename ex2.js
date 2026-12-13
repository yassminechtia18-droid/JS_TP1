let prix = "250";
let quantite = "3"; 
const tauxTVA = 0.20; 

console.log(typeof(quantite));
console.log(typeof(prix));
console.log(typeof(tauxTVA));

console.log(prix+quantite);
console.log(prix*quantite);

console.log(Number(prix));
console.log(Number(quantite));

let MontantHT=prix*quantite;
console.log(MontantHT);

let MontantTVA=MontantHT*tauxTVA;
console.log(MontantTVA);

let MontantTTC=MontantHT*MontantTVA;
console.log(MontantTTC);