//odkazy na vstupní textboxy
const cislo1 = document.getElementById('cislo1');
const cislo2 = document.getElementById('cislo2');
const cislo3 = document.getElementById('cislo3');
//odkaz na výstupní textarea
const vysledek = document.getElementById('vysledek');

function najdiMaximum() {
    const cs1 = Number(cislo1.value);
    const cs2 = Number(cislo2.value);
    const cs3 = Number(cislo3.value);
    if (cs1>cs2) {
        vysledek.value = cs1;
    }
    else {
        vysledek.value = cs2;
     } 

}