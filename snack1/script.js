/*Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.
*/

const biciDaCorsa = [
    {nome: "Pinarello", peso: 1},
    {nome: "Bianchi", peso: 10},
    {nome: "Bold", peso: 7},
    {nome: "Cannondale", peso: 3},
    {nome: "Cipollini", peso: 14},
    {nome: "Colnago", peso: 11},
    {nome: "Scott", peso: 23},
    {nome: "Trek", peso: 133},    
]




/*
versione manuale
*/


let pesoMinore = parseInt(biciDaCorsa[0].peso);
let biciPiuLeggera = biciDaCorsa[0].nome;
for (let index = 1; index < biciDaCorsa.length; index++) {
    if (parseInt(pesoMinore) > parseInt(biciDaCorsa[index].peso)) {
        pesoMinore = parseInt(biciDaCorsa[index].peso);
        biciPiuLeggera = biciDaCorsa[index].nome;
    }
}
console.log(biciPiuLeggera);
