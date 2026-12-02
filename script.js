const model = document.querySelector("#kostel");
const info = document.querySelector("#info");

// 1) Kliknutí na popisek: text pod model a přiblížení k popisku
document.querySelectorAll(".popisek").forEach((popisek) => {
    popisek.addEventListener("click", () => {
        info.textContent = popisek.textContent + ": " + popisek.dataset.info;
        model.cameraTarget = popisek.dataset.position;   // kamera se zaměří na popisek
    });
});

// 2) Tlačítka s přednastavenými pohledy
document.querySelectorAll(".pohled").forEach((tlacitko) => {
    tlacitko.addEventListener("click", () => {
        model.cameraOrbit = tlacitko.dataset.orbit;
        model.cameraTarget = tlacitko.dataset.target;
    });
});

// 3) Zapnutí a vypnutí automatického otáčení
const otaceni = document.querySelector("#otaceni");

otaceni.addEventListener("click", () => {
    model.autoRotate = !model.autoRotate;
    otaceni.textContent = model.autoRotate ? "Zastavit otáčení" : "Spustit otáčení";
});

// 4) Pomocník pro popisky: po kliknutí do modelu vypíše do konzole souřadnice bodu.
// Konzoli otevřeme klávesou F12 (záložka Console).
model.addEventListener("click", (udalost) => {
    const bod = model.positionAndNormalFromPoint(udalost.clientX, udalost.clientY);
    if (bod) {
        const p = bod.position;
        console.log(`data-position="${p.x.toFixed(2)}m ${p.y.toFixed(2)}m ${p.z.toFixed(2)}m"`);
    }
});