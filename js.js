const greeting = document.getElementById("animation");
var t = 5;
var count = 0;

greeting.addEventListener("animationend", change);

function change() {
    greeting.innerHTML = "Welcome";
    greeting.setAttribute("style", "all: revert; text-Align: center; position: relative; top: 50%");
    animace1();
}

function animace1() {
    const o = setInterval(vzestup, 10); 
    function vzestup() {
        greeting.style.fontSize = t/25 + "vmin"; 
        t += 17; 
        if (t > 700) {greeting.style.color = "green";} 
        if (t === 804) {count++; 
            if (count === 5) {clearInterval(o); animace2(); return};
            clearInterval(o); pokles();
        }
    }
}

function pokles() {
    const o = setInterval(pokles1, 10); 
    function pokles1() {
        greeting.style.fontSize = t/25 + "vmin"; 
        t -= 17; 
        if (t < 700) {greeting.style.color = "black";}
        if (t === 5) {count++; clearInterval(o); animace1();}
    }
}

function animace2() {
    const o = setInterval(pokles3, 10); 
    function pokles3() {
        t -= 4; 
        greeting.style.fontSize = t/25 + "vmin"; 
        if (t === 312) {clearInterval(o); zobrazit()}
    }
} 

function zobrazit() {
    var opac = 0;
    $(document).ready(function(){$("#czech, #english,#photo, #calculator, #introduction, #footer, #slideshow, #treti, #ctvrty, #list, #paty, #sesty, #sedmy, #osmy").fadeIn(6000);});
    greeting.style.textShadow = "0.4vmin -0.4vmin 0.5vmin grey"; 
    document.getElementById("list").setAttribute("style", "display: flex; flex-Direction: column");
    bcGround(); 
    function bcGround() {
        const op = setInterval(bcground2, 30); 
        function bcground2() {
            opac += 0.005; 
            document.getElementById("body").style.backgroundImage = "linear-gradient(to bottom right, rgba(112,255,255,"+opac+
            "), white, rgba(112,255,255,"+opac+"), white, rgba(112,255,255,"+opac+"), white)";
            document.getElementById("body").style.backgroundAttachment = "fixed";
        } 
        if (opac === 1) {clearInterval(op)};
    }
}; 

function background1() {
    document.getElementById("english").style.background = "chartreuse"; 
    document.getElementById("czech").style.background = "none";
}

function background2() {
    document.getElementById("english").style.background = "none"; 
    document.getElementById("czech").style.background = "chartreuse";
}






