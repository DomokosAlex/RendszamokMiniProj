
/*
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

*/


window.addEventListener("load", () => {


    const plates = [
        { code: "HU", name: "Hungary", rarity: "Common", found: false, timestamp: null, image: "./images/hu.jpg" },
        { code: "UA", name: "Ukraine", rarity: "Common", found: false, timestamp: null, image: "./images/ua.png" },
        { code: "RO", name: "Romania", rarity: "Common", found: false, timestamp: null, image: "./images/ro.png" },

        { code: "SK", name: "Slovakia", rarity: "Uncommon", found: false, timestamp: null, image: "./images/sk.png" },
        { code: "AT", name: "Austria", rarity: "Uncommon", found: false, timestamp: null, image: "./images/a.jpg" },
        { code: "DE", name: "Germany", rarity: "Uncommon", found: false, timestamp: null, image: "./images/d.jpg" },
        { code: "CZ", name: "Czechia", rarity: "Uncommon", found: false, timestamp: null, image: "./images/cz.jpg" },
        { code: "PL", name: "Poland", rarity: "Uncommon", found: false, timestamp: null, image: "./images/pl.jpg" },

        { code: "RS", name: "Serbia", rarity: "Rare", found: false, timestamp: null, image: "./images/srb.jpg" },
        { code: "HR", name: "Croatia", rarity: "Rare", found: false, timestamp: null, image: "./images/hr.png" },
        { code: "IT", name: "Italy", rarity: "Rare", found: false, timestamp: null, image: "./images/I.jpg" },
        { code: "MD", name: "Moldova", rarity: "Rare", found: false, timestamp: null, image: "./images/md.png" },
        { code: "CH", name: "Switzerland", rarity: "Rare", found: false, timestamp: null, image: "./images/s.png" },

        { code: "NL", name: "Netherlands", rarity: "Epic", found: false, timestamp: null, image: "./images/nl.jpg" },
        { code: "BG", name: "Bulgaria", rarity: "Epic", found: false, timestamp: null, image: "./images/bg.png" },
        { code: "FR", name: "France", rarity: "Epic", found: false, timestamp: null, image: "./images/f.jpg" },
        { code: "AL", name: "Albania", rarity: "Epic", found: false, timestamp: null, image: "./images/al.jpg" },
        { code: "SI", name: "Slovenia", rarity: "Epic", found: false, timestamp: null, image: "./images/slo.png" },

        { code: "BE", name: "Belgium", rarity: "Mythic", found: false, timestamp: null, image: "./images/b.png" },
        { code: "LU", name: "Luxembourg", rarity: "Mythic", found: false, timestamp: null, image: "./images/l.png" },
        { code: "XK", name: "Kosovo", rarity: "Mythic", found: false, timestamp: null, image: "./images/rks.png" },
        { code: "DK", name: "Denmark", rarity: "Mythic", found: false, timestamp: null, image: "./images/dk.png" },
        { code: "BA", name: "Bosnia and Herzegovina", rarity: "Mythic", found: false, timestamp: null, image: "./images/bih.png" },
        { code: "SE", name: "Sweden", rarity: "Mythic", found: false, timestamp: null, image: "./images/sw.png" },
        { code: "NO", name: "Norway", rarity: "Mythic", found: false, timestamp: null, image: "./images/n.png" },
        { code: "FI", name: "Finland", rarity: "Mythic", found: false, timestamp: null, image: "./images/fin.png" },

        { code: "ME", name: "Montenegro", rarity: "Legendary", found: false, timestamp: null, image: "./images/mne.png" },
        { code: "MK", name: "North Macedonia", rarity: "Legendary", found: false, timestamp: null, image: "./images/mk.png" },
        { code: "TR", name: "Turkey", rarity: "Legendary", found: false, timestamp: null, image: "./images/tr.png" },
        { code: "GR", name: "Greece", rarity: "Legendary", found: false, timestamp: null, image: "./images/gr.png" },
        { code: "ES", name: "Spain", rarity: "Legendary", found: false, timestamp: null, image: "./images/e.png" },
        { code: "PT", name: "Portugal", rarity: "Legendary", found: false, timestamp: null, image: "./images/p.png" },
        { code: "EE", name: "Estonia", rarity: "Legendary", found: false, timestamp: null, image: "./images/est.png" },
        { code: "LT", name: "Lithuania", rarity: "Legendary", found: false, timestamp: null, image: "./images/lt.png" },
        { code: "LV", name: "Latvia", rarity: "Legendary", found: false, timestamp: null, image: "./images/lv.png" },

        { code: "SM", name: "San Marino", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/snm.png" },
        { code: "VA", name: "Vatican City", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/vat.png" },
        { code: "AD", name: "Andorra", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/and.png" },
        { code: "IE", name: "Ireland", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/irl.png" },
        { code: "GB", name: "United Kingdom", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/gb.png" },
        { code: "BY", name: "Belarus", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/by.png" },
        { code: "IS", name: "Iceland", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/is.png" },
        { code: "RU", name: "Russia", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/rus.png" },
        { code: "GI", name: "Gibraltar", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/gbz.png" },
        { code: "CY", name: "Cyprus", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/cy.png" },
        { code: "GE", name: "Georgia", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/ge.png" },
        { code: "AZ", name: "Azerbaijan", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/az.png" },
        { code: "AM", name: "Armenia", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/am.png" }
    ];


    if (!localStorage.getItem("plates")) {
        localStorage.setItem("plates", JSON.stringify(plates));
    }

    LoadUI();


});


function LoadUI() {

    const SavedPlates = JSON.parse(localStorage.getItem("plates"));

    const rar = {
        "Common": document.getElementById("Common"),
        "Uncommon": document.getElementById("Uncommon"),
        "Rare": document.getElementById("Rare"),
        "Epic": document.getElementById("Epic"),
        "Mythic": document.getElementById("Mythic"),
        "Legendary": document.getElementById("Legendary"),
        "Ultra-Legendary": document.getElementById("Ultra-Legendary"),

    }



    SavedPlates.forEach(e => {
        const elem = rar[e.rarity];
        if (!e.found) {
            elem.innerHTML += ` <div class="col-sm-12 col-md-6 col-lg-3 d-flex justify-content-center flex-row">
                <div class="card p-2 background text-white" style="width: 18rem;">
                    <img src="${e.image}" class="card-img-top my-2" alt="...">
                    <div class="card-body d-flex justify-content-center flex-column">
                        <h5 class="card-title text-center my-2 fs-3">${e.name}</h5>
                        <button class="btn btn-primary my-2" data-country="${e.code}">Found?</button>
                    </div>
                </div>
            </div> `
        }else{
             elem.innerHTML += ` <div class="col-sm-12 col-md-6 col-lg-3 d-flex justify-content-center flex-row">
                <div class="card p-2 background text-white" style="width: 18rem;">
                    <img src="${e.image}" class="card-img-top my-2" alt="...">
                    <div class="card-body d-flex justify-content-center flex-column">
                        <h5 class="card-title text-center my-2 fs-3">${e.name}</h5>
                        <button class="btn btn-success my-2 disabled" data-country="${e.code}">FOUND!</button>
                    </div>
                </div>
            </div> `
        }

    });



}


function Found(code) {
    const SavedPlates = JSON.parse(localStorage.getItem("plates"));


    SavedPlates.forEach((r) => {
        if (r.code === code) {
            r.found = true;

        }
    })

    localStorage.setItem("plates", JSON.stringify(SavedPlates));


}


document.addEventListener("click", (event) => {

    const btn = event.target.closest("button[data-country]");

    if (btn === null) {
        return;
    }


    btn.classList.replace("btn-primary", "btn-success");
    btn.classList.add("disabled")
    btn.textContent = "FOUND!";
    

    const code = btn.dataset.country;
    Found(code);

});