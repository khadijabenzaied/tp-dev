import { add, subtract } from "./index";

console.log("Add(1, 4):", add(1, 4));
console.log("Subtract(1, 4):", subtract(1, 4));


import type { User } from "./types"; 

const user: User = { id: 1, name: "khadija" };
console.log("User:", user);