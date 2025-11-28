//1. Crée une fonction add(a: number, b: number): number.
function add(a, b) {
    return a + b;
}
console.log(add(1, 1));
//2. Crée une fonction greet(name: string, age?: number) qui affiche un message différent selon si l’âge est fourni ou non.
function greet(name, age) {
    if (age) {
        console.log("you won", name);
    }
    else {
        console.log("you lose", name);
    }
}
greet("khadija", 22);
//3. Crée une fonction power(base: number, exp: number = 2) qui calcule une puissance avecun exposant par défaut.
function power(base, exp) {
    if (exp === void 0) { exp = 2; }
    return base * exp;
}
console.log(power(3));
function combine(a, b) {
    return a + b;
}
console.log(combine(55, 66));
console.log(combine("salut", "khadija"));
