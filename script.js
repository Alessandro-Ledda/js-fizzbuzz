//Consegna:
//Scrivi un programma che stampi i numeri da 1 a 100,
//ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.
//Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz


//SETUP
let multipli = [];
const listaNum = document.getElementById("lista-output")

//ELABORAZIONE
//CREARE IL RANGE DA 1 A 100
//CICLARE PARTE DA UNO SI INTERROMPE A 100 COMPRESO (CICLO FOR)
for (let i = 1; i <= 100; i++) {
    // ALTRIMENTI SE I NUMERI SONO MULTIPLI SIA SI 3 CHE DI 5 (AND) STAMPA FIZZBUZZ
    if (i % 3 === 0 && i % 5 === 0) {
        multipli = "FizzBuzz";
        listaNum.innerHTML += `<li> ${multipli}</li>`;

    //SE I NUMERI IN LISTA SONO MULTIPLI DI 3 STAMPA FIZZ   
    } else if (i % 3 === 0) {
        multipli = "Fizz";
        listaNum.innerHTML += `<li> ${multipli}</li>`;

    // SE I NUMERI IN LISTA SONO MULTIPLI DI 5 STAMPA BUZZ 
    } else if (i % 5 === 0) {
        multipli = "Buzz";
        listaNum.innerHTML += `<li> ${multipli}</li>`;

    //ALTRIMENTI NESSUN CAMBIAMENTO
    } else {
        multipli = i;
        listaNum.innerHTML += `<li> ${multipli}</li>`;
    }
    
    console.log(multipli);
}

//OUTPUT
//STAMPO A VIDEO SU HTML
// AGGIUNGERE + PER NON SOVRASCRIVERE
document.getElementById("lista-output").innerHTML += multipli;