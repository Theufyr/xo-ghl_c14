document.getElementById("wait").style.display = "none";
async function fetchOffers() {
    document.getElementById("wait").style.display = "inherit";
    const response = await fetch('https://corsproxy.io/?url=https://codepassport.dev/api/offers');
    // pour lire le contenu de la réponse, il faut le décoder en json
    const offers = await response.json();
    offers.forEach(element => {
        const h2 = document.createElement("h2");
        h2.textContent = element.titre;
         document.getElementById("offers").appendChild(h2);
        const p = document.createElement("p");
        p.textContent = element.description;
        document.getElementById("offers").appendChild(p);
        document.getElementById("wait").style.display = "none";
    });
}
fetchOffers();