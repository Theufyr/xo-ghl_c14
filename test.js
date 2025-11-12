// fetch va chercher la promesse à l'adresse indiquée
const promise = fetch('https://codepassport.dev/api/offers'); // on appelle fetch avec une URL d'API
console.log(promise); // affiche la promesse retournée par fetch

// sans await, l'appel n'attend pas la réponse
const response = await fetch('https://codepassport.dev/api/offers'); // on appelle fetch avec une URL d'API
console.log(response); // affiche la promesse retournée par fetch

// pour utiliser await, il faut être dans une fonction déclarée en async :
async function fetchOffers() {
//    const response = await fetch('https://codepassport.dev/api/offers');
    const response = await fetch('https://dummyjson.com/recipes');
    const offers = await response.json();
    console.log(offers);
}
fetchOffers();