Pour ce premier exercice, tu peux reprendre la fonction `fetchOffers()` qu’on a créé plus haut. Le but de cet exercice va être de générer du HTML à partir de la donnée plutôt que faire un simple `console.log()`.

Par exemple, le HTML généré pour une offre, pourrait ressembler à ça :

 
```html
<h2>Traducteur·ice en Chef d'Émojis</h2>
<p>Parlez-vous couramment le langage des émojis ? Nous recrutons une personne en tant que Traducteur en Chef d'Émojis pour combler le fossé de communication entre les développeurs et les personnes concernées, qu'elles soient techniques ou non. La personne doit avoir un talent pour traduire un code complexe en émojis expressifs et vice versa. Des points bonus si la personne peut décoder les messages secrets cachés dans les 💻🤔🚀.</p>
```

💡 Indice : tu peux utiliser la propriété `innerHTML` et les template strings pour générer le HTML à partir du JSON