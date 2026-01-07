function addition(nombre1,nombre2) {
  let resultat = nombre1;
  resultat += nombre2;
  return resultat;
}
function factoriel(n) {
    let resultat = 0;
    for(let i=1;i<=n;i++){
        resultat+=i;
    }
  return resultat;
}
alert(addition(5,10));
alert(factoriel(5));