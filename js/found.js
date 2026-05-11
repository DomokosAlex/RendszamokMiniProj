




function Found(country) {

    localStorage.setItem(country, "found");

    confetti({
        particleCount: 1000,
        startVelocity: 100,
        spread: 180,
        gravity: 0.3,
        origin:{x:0.5,y:1 }
    });



    Refresh();

}


function Refresh() {

    let gombok = document.querySelectorAll("button");
    const count = document.getElementById("count");


    gombok.forEach((e, i) => {

        if (localStorage.getItem(e.dataset.country) == "found") {

            e.classList.remove("btn-primary");
            e.classList.add("btn-success");
            e.classList.add("disabled");
            e.textContent = "FOUND!";

        }
    });


    count.textContent = `Összesen megtalálva: ${localStorage.length}`;

}

window.addEventListener("load", Refresh);