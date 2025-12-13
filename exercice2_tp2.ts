//1.Déclare une variable name de type string, age de type number, et isAdmin de type boolean.
let nom :string="khadija" ;
let agee:number=22;
let isAdmin:boolean=true;

//2. Crée un tableau scores contenant uniquement des nombres.
let scores:number[]=[3,4,5];

//3. Crée un tuple [string, number] pour représenter un étudiant.
let etudiant:[string,number]=["khadija",22];

//4. Crée un enum Role { User, Admin, SuperAdmin } et affecte-lui une valeur.
enum Role {
    User,
    Admin,
    SuperAdmin
}

let role:Role = Role.User;
console.log("Valeur numérique de Admin :", Role.Admin); // 1
console.log("Nom de la valeur role :", Role[role]);      // "User"


