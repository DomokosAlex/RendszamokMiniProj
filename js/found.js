class Country{
    constructor(code, name, rarity, found, timestamp){
        this.code = code;
        this.name = name;
        this.rarity = rarity;
        this.found = found;
        this.timestamp = timestamp;
    }
}




function Found(country) {

    localStorage.setItem(country, "found");

    confetti({
        particleCount: 1000,
        startVelocity: 100,
        spread: 180,
        gravity: 0.3,
        origin: { x: 0.5, y: 1 }
    });



    Refresh();

}


function Refresh() {

    let gombok = document.querySelectorAll("button");
    const count = document.getElementById("count");

    const prog = document.getElementById("progress");
    const aktualbar = document.getElementById("aktualbar");
    gombok.forEach((e, i) => {

        if (localStorage.getItem(e.dataset.country) == "found") {

            e.classList.remove("btn-primary");
            e.classList.add("btn-success");
            e.classList.add("disabled");
            e.textContent = "FOUND!";

        }
    });


    count.textContent = `Összesen megtalálva: ${localStorage.length}/49`;

    prog.ariaValueNow = (localStorage.length / 49) * 100;
    aktualbar.style.width = `${(localStorage.length / 49) * 100}%`;
    
}

window.addEventListener("load", Refresh);