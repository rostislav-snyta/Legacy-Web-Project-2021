const displej = document.getElementById("displej");

function funkce0() {
    if (displej.innerHTML.length > 20){return}; 
    if (displej.innerHTML != "0") {displej.innerHTML += 0}
}

function funkce1az9(event) {
    if (displej.innerHTML.length > 20) {return};
    if (displej.innerHTML === "0") {displej.innerHTML = event.target.innerHTML} 
    else {displej.innerHTML += event.target.innerHTML}
}

function multPlusDiv(event) {
    if (displej.innerHTML.endsWith(" ")||displej.innerHTML.endsWith(".")) {return}
    else {displej.innerHTML += event.target.innerHTML}
}

function minus() {
    var displej2 = displej.innerHTML;
    var posledni2 = displej2.slice(displej2.length - 2, displej2.length);
    if (displej.innerHTML.endsWith(".")||posledni2.match(/(\+ |\- |\/ |\* )/)) {return};
    if (displej.innerHTML == 0) {displej.innerHTML = " - "}
    else {displej.innerHTML += " - "}
}

function decimal() {
    var f = 0; 
    const a = Array.from(displej.innerHTML); 
    Number(a); 
    const b = a.reverse(); 
    const h = displej.innerHTML.match(/\D/g);
    if (displej.innerHTML.endsWith(".")||displej.innerHTML.endsWith(" ")) {return};
    if (displej.innerHTML === "0") {displej.innerHTML += "."; return};
    if (h === null) {displej.innerHTML += "."; return};
    do {f++} while (b[f].match(/\d/g));
    if (b[f] === ".") {return} else {displej.innerHTML += "."}
};

function del1() {
    if (displej.innerHTML.endsWith(" ")) {displej.innerHTML = displej.innerHTML.slice(0, -2)};
    if (displej.innerHTML.length < 2) {displej.innerHTML = "0"}
    else {displej.innerHTML = displej.innerHTML.slice(0, -1)}
}

function delAll() {
    displej.innerHTML = "0";
}

function equals() {
    if (displej.innerHTML.endsWith(" ")||displej.innerHTML.includes(" ") === false) {return};
    if (displej.innerHTML.startsWith(" -")) {
        const b = "new Big(-";
        const displej2 = displej.innerHTML;
        const novyDisplej = displej2.slice(3, displej2.length);
        const c = novyDisplej.replace(/\+/g, ").plus(").replace(/\-/g, ").minus(").replace(/\//g, ").div(").replace(/\*/g, ").times(");
        const d = ").valueOf()"; 
        displej.innerHTML = eval(b+c+d)
    } else {
        const b = "new Big("; 
        const c = displej.innerHTML.replace(/\+/g, ").plus(").replace(/\-/g, ").minus(").replace(/\//g, ").div(").replace(/\*/g, ").times(");
        const d = ").valueOf()"; 
        displej.innerHTML = eval(b+c+d)
    }
} 
   
document.addEventListener('keypress', (event) => {var name = event.key;
    if (name === "=") {equals()};
    if (name === "-") {minus()};
    if (name === ".") {decimal()};
    if (name === "0") {funkce0()};
    if (name === "d") {del1()}; 
    if (name === "D") {delAll()};
    if (name.match(/[1-9]/)) {funkce1az9key()};
    if (name.match(/(\*|\+|\/)/)) {multPlusDivKey()};
    
    function multPlusDivKey() {
        if (displej.innerHTML.endsWith(" ")||displej.innerHTML.endsWith(".")) {return} 
        else {displej.innerHTML += " " + name + " "}
    }
    function funkce1az9key() {
        if (displej.innerHTML.length > 20) {return};
        if (displej.innerHTML === "0") {displej.innerHTML = name} 
        else {displej.innerHTML += name}
    };
})






