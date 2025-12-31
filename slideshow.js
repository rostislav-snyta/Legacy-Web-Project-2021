const prvni = document.getElementById("animals1");
const druhy = document.getElementById("paradise");
const treti = document.getElementById("animals2");
const ctvrty = document.getElementById("singapore");
const obrazek = [prvni, druhy, treti, ctvrty];
var t = 0;
var cislo = 0;

rozjezd()
function rozjezd() {
   if (cislo === 4) {cislo = 0}; 
   const o = setInterval(vzestup1, 25); 
   function vzestup1() {t++; obrazek[cislo].style.opacity = t/200; 
      if (t === 200) {
          clearInterval(o); setTimeout(stagnace1, 5000);
      }
    }
};
    
function stagnace1() {
    const p = setInterval(pokles1, 25); 
    function pokles1() {
        t--; 
        obrazek[cislo].style.opacity = t/200; 
        if (t === 0) {
            clearInterval(p); cislo++; rozjezd();
        }
    }
};

