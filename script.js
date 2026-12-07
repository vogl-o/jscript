function pozdrav() {
    let jmeno = prompt("Jak se jmenuješ?");
    alert("Ty jsi " + jmeno + "? Pěkně Tě vítám");
}

pozdrav();


let odpoved = prompt("Půjdeš na ples? Napiš ano nebo ne.");
if (odpoved == "ano") {
    alert("Super, vidime se pře branami KaSka!");
} else if (odpoved == "ne") {
    alert("Aspoň zbydou chlebíčky pro ostatní.");
} else {
    alert("Nerozumím, napiš ano nebo ne.");
}






function datum() {
    let dnes = new Date();
    let den = dnes.getDate();
    let mesic = dnes.getMonth() + 1;
    let rok = dnes.getFullYear();
    let dny = ["neděle", "pondělí", "úterý", "středa", "čtvrtek", "pátek", "sobota"];
    let dnyIndex = dnes.getDay();
    let dnyNazev = dny[dnyIndex];

    document.getElementById("datum").innerText = "Dnes je " + dnyNazev + " " + den + ". " + mesic + ". " + rok;
}

datum();




function odpocet() {
    let dnes = new Date();
    let nyni = dnes.getTime();
    let plesDen = new Date(2027, 0, 23);
    let plesTime = plesDen.getTime();
    let rozdil = plesTime - nyni;
    let dny = Math.floor(rozdil / (1000 * 60 * 60 * 24));

    document.getElementById("odpocet").innerText = "Do plesu zbývá " + dny + " dní.";
}

odpocet();