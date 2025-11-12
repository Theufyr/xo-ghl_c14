document.getElementById("wait").style.display = "none";
async function fetchOffers() {
    document.getElementById("wait").style.display = "inherit";
    const response = await fetch('https://dummyjson.com/recipes');
    // pour lire le contenu de la réponse, il faut le décoder en json
    const datas = await response.json();
    datas.recipes.forEach(element => {
        const nameRecipe = document.createElement("h2");
        nameRecipe.textContent = element.name;
        document.getElementById("recipes").appendChild(nameRecipe);
        const ingredientsRecipe = document.createElement("p");
        ingredientsRecipe.textContent = element.ingredients.join(", ");
        document.getElementById("recipes").appendChild(ingredientsRecipe);
        const instructionsRecipe = document.createElement("p");
        instructionsRecipe.textContent = element.instructions.join(". ");
        document.getElementById("recipes").appendChild(instructionsRecipe);
        const infosRecipe = document.createElement("div");
        infosRecipe.textContent = `preparation : ${element.prepTimeMinutes}mn, cooking : ${element.cookTimeMinutes}mn, servings : ${element.servings} pers, difficulty : ${element.difficulty}, cuisine : ${element.cuisine}, calories : ${element.caloriesPerServing}`;
        document.getElementById("recipes").appendChild(infosRecipe);
        document.getElementById("wait").style.display = "none";
    });
}
fetchOffers();