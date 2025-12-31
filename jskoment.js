var count = 0;
var t = 0;
const english = document.getElementById("aj");
const czech = document.getElementById("cj");
const blik1 = document.getElementById("blik1");
const blik2 = document.getElementById("blik2");

function b1() {
    english.setAttribute("style", "color: rgb(250, 228, 157); font-Weight: 900");
    czech.setAttribute("style", "color: black; font-Weight: 100");
}

function b2() {
    english.setAttribute("style", "color: black; font-Weight: 100");
    czech.setAttribute("style", "color: rgb(250, 228, 157); font-Weight: 900");
}

setInterval(blikani, 1300);

function blikani() {
    t++;
    if (Number.isInteger(t/2) === true) {
        blik1.style.fontWeight = "400"; 
        blik2.style.fontWeight = "600";
    } else {
        blik1.style.fontWeight = "600"; 
        blik2.style.fontWeight = "400";
    }
}

function heslo() {
    count++;
    if (count === 5) {document.getElementById("prekryti").style.display = "none"}
}

    

    

        
            
        


