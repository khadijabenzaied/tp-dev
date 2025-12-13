var a=2;
let b="bonjour";
const prix=200;
console.log(`${a} ${b} ${prix}`);
{
    let b="hello";
    var a=3;
    console.log(`${b}`);
    console.log(`${a}`);
}
console.log(`${a} ${b} ${prix}`);
//si on reaffecte une constante on aura une erreur