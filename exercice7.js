const notes = [12, 5, 17, 9, 20];
const somme=notes.reduce((accumulateur,valeurcourante)=>accumulateur + valeurcourante,0);
const moy=somme/notes.length;
console.log(`${moy}`);
notes.sort((a, b) => b - a);
console.log(notes); 
const notesValides = notes.filter(note => note >= 10);
console.log(notesValides);