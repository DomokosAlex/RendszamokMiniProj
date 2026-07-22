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
        { code: "AM", name: "Armenia", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/am.png" },
        { code: "M", name: "Malta", rarity: "Ultra-Legendary", found: false, timestamp: null, image: "./images/m.png" }
    ];


    if (!localStorage.getItem("plates")) {
        localStorage.setItem("plates", JSON.stringify(plates));
    }

    SyncPlates(plates);
    LoadUI();

});

function SyncPlates(plates) {
    const SavedPlates = JSON.parse(localStorage.getItem("plates"));

    plates.forEach((e) => {


        let exists = SavedPlates.some(n => n.code === e.code);
        if (!exists) {
            SavedPlates.push(e);
        }

    });
    localStorage.setItem("plates", JSON.stringify(SavedPlates));

}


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


    Object.values(rar).forEach((e) => {
        e.innerHTML = "";
    });

    SavedPlates.forEach(e => {
        const elem = rar[e.rarity];

        if (!e.found) {
            elem.innerHTML += ` <div class="col-sm-12 col-md-6 col-lg-3 d-flex justify-content-center flex-row">
                <div class="card p-2 background text-white" style="width: 18rem;">
                    <img src="${e.image}" class="card-img-top my-2" alt="...">
                    <div class="card-body d-flex justify-content-center flex-column">
                        <h5 class="card-title text-center my-2 fs-3">${e.name}</h5>
                        <button class="btn btn-primary my-2 btn-found-animate" data-action="Found" data-country="${e.code}" data-rarity="${e.rarity}">Found?</button>
                    </div>
                </div>
            </div> `
        } else {
            elem.innerHTML += ` <div class="col-sm-12 col-md-6 col-lg-3 d-flex justify-content-center flex-row">
                <div class="card p-2 background text-white" style="width: 18rem;">
                    <img src="${e.image}" class="card-img-top my-2" alt="...">
                    <div class="card-body d-flex justify-content-center flex-column">
                        <h5 class="card-title text-center my-2 fs-3">${e.name}</h5>
                        <button class="btn btn-success my-2 disabled btn-found-animate" data-country="${e.code}" data-rarity="${e.rarity}">FOUND!</button>
                    </div>
                </div>
            </div> `
        }

    });


    const aktualbar = document.getElementById("aktualbar");

    let le =  (SavedPlates.filter(n => n.found).length / 49) * 100;
   
    if(le === 100){
        aktualbar.classList.add("bg-success");

    }else{
        aktualbar.classList.remove("bg-success");
        aktualbar.classList.add("bg-primary");
    }

    aktualbar.style.width = le + "%";
    document.getElementById("count").textContent = `Összesen megtalálva: ${JSON.parse(localStorage.getItem("plates"))
        .filter(n => n.found).length}/${SavedPlates.length}`;

}


function Found(code, flag) {
    const SavedPlates = JSON.parse(localStorage.getItem("plates"));


    SavedPlates.forEach((r) => {
        if (r.code === code) {

            r.found = flag;
            if (flag) {
                r.timestamp = new Date().toISOString();
            } else {
                r.timestamp = null;
            }


        }
    })

    localStorage.setItem("plates", JSON.stringify(SavedPlates));
    ModalUI();
    LoadUI();

}

function RarityChange(code, rarity) {
    const SavedPlates = JSON.parse(localStorage.getItem("plates"));

    SavedPlates.forEach((r) => {
        if (r.code === code) {

            r.rarity = rarity;

        }
    })

    localStorage.setItem("plates", JSON.stringify(SavedPlates));

    ModalUI();
    LoadUI();

}

document.addEventListener("click", (event) => {

    const btn = event.target.closest(
        "button[data-action='Found'], button[data-action='Remove'], button[data-rarity], button[data-action='UpdateRarity']"
    );
    if (!btn) {
        return;
    }

    const rarity = btn.dataset.rarity;
    
    if (btn.dataset.action == "UpdateRarity") {

        RarityChange(btn.dataset.country, rarity);

    }
    const code = btn.dataset.country;
    if (btn.dataset.action == "Found") {
        btn.classList.replace("btn-primary", "btn-success");
        btn.classList.add("disabled")
        btn.textContent = "FOUND!";
        btn.disabled = true;
        SparkEffect(rarity, event);
        Found(code, true);

    } else {
        btn.classList.replace("btn-success", "btn-primary");
        btn.classList.add("enabled")
        btn.textContent = "Found?";
        btn.disabled = false;

        Found(code, false);
    }





});


const RARITY_COLORS = {
    "Common": ["#b0b0b0", "#d0d0d0"],
    "Uncommon": ["#4caf50", "#81c784"],
    "Rare": ["#2196f3", "#64b5f6"],
    "Epic": ["#9c27b0", "#ba68c8"],
    "Mythic": ["#e91e63", "#f06292"],
    "Legendary": ["#ff9800", "#ffb74d"],
    "Ultra-Legendary": ["#ffd700", "#fff176", "#ffffff"]
};

const PARTICLE_COUNTS = {
    "Common": 30, "Uncommon": 40, "Rare": 80,
    "Epic": 100, "Mythic": 130, "Legendary": 160, "Ultra-Legendary": 220
};

function SparkEffect(rarity, event) {
    const rect = event.target.getBoundingClientRect();
    confetti({
        particleCount: PARTICLE_COUNTS[rarity] || 50,
        spread: 360,
        startVelocity: 25,
        ticks: 100,
        decay: 0.9,
        gravity: 1,  
        origin: {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight - 0.1
        },
        colors: RARITY_COLORS[rarity] || RARITY_COLORS["Common"]
    });
}


const modal = document.getElementById("modaltrig");


function ModalUI() {

    const modalbody = document.getElementById("modalbody");
    const SavedPlates = JSON.parse(localStorage.getItem("plates"));
    const found = document.getElementById("Found");
    const modalNumFound = document.getElementById("ModalNumFound");

    const rarity = document.getElementById("Rarity");
    rarity.innerHTML = "";
    found.innerHTML = "";

    let numfound = 0;
    SavedPlates.forEach(e => {

        if (e.found) {
            numfound++;
            found.innerHTML += ` <div class="col-12 d-flex justify-content-center flex-row my-2">
                <div class="card p-2 background text-white" style="width: 18rem;">
                    <img src="${e.image}" class="card-img-top my-2" alt="...">
                    <div class="card-body d-flex justify-content-center flex-column">
                        <h5 class="card-title text-center my-2 fs-3">${e.name}</h5>
                        <h5 class="card-title text-center my-2 fs-3">Found on: <br> ${new Date(e.timestamp).toLocaleString("hu-HU", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit"
            })}</h5>
                        <button class="btn btn-danger my-2" data-action="Remove" data-country="${e.code}">Remove?</button>
                    </div>
                </div>
            </div> `;
        }

    });


    SavedPlates.forEach(e => {



        rarity.innerHTML += ` <div class="col-12 d-flex justify-content-center flex-row my-2">
                <div class="card p-2 background text-white" style="width: 18rem;">
                    <img src="${e.image}" class="card-img-top my-2" alt="...">
                    <div class="card-body d-flex justify-content-center flex-column">
                        <h5 class="card-title text-center my-2 fs-3">${e.name}</h5>
                        <h5 class="card-title text-center my-2 fs-3">${e.rarity}</h5>
                        <div class="btn-group dropup">
  <button type="button" class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
    Select Rarity
  </button>
  <ul class="dropdown-menu">
        <li><button class="dropdown-item" data-rarity="Common" data-action="UpdateRarity" data-country=${e.code}>
                Common
            </button>
        
        </li>
        <li><button class="dropdown-item" data-rarity="Rare" data-action="UpdateRarity" data-country=${e.code}>
                Rare
            </button></li>
        <li><button class="dropdown-item" data-rarity="Legendary" data-action="UpdateRarity" data-country=${e.code}>
                Legendary
            </button></li>
    </ul>
</div>
        `;


    });


    if (numfound == 0) {
        found.innerHTML = `<h3 class="text-center">No plates found yet!</h3>`;
    }

    modalNumFound.textContent = `Found: ${numfound}/${SavedPlates.length}`;


}

modal.addEventListener("click", ModalUI);



///backup (export)
document.getElementById("createBackup").addEventListener("click", () => {


    const data = localStorage.getItem("plates");

    const blob = new Blob([data], { type: "application/json" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "plates_backup.json";
    a.click();

    URL.revokeObjectURL(url);

});

const fileInput = document.getElementById("BackupFileInput");

//backup (import)
document.getElementById("importBackup").addEventListener("click", () => {


    fileInput.click();


});


document.getElementById("BackupFileInput").addEventListener("change", () => {


    const file = fileInput.files[0];

    if (!file) return;


    const reader = new FileReader();

    reader.readAsText(file);
    reader.onload = () => {

        const data = reader.result;

        try {
            JSON.parse(data);
            localStorage.setItem("plates", data);
            SyncPlates(JSON.parse(data));
            LoadUI();
            ModalUI();
            alert("Backup imported successfully!");
        }
        catch (e) {
            alert("Backup Import failed! Invalid JSON file.");
        }


    };




});