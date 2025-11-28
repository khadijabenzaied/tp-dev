//1.Déclare une variable name de type string, age de type number, et isAdmin de type boolean.
var nom = "khadija";
var agee = 22;
var isAdmin = true;
//2. Crée un tableau scores contenant uniquement des nombres.
var scores = [3, 4, 5];
//3. Crée un tuple [string, number] pour représenter un étudiant.
var etudiant = ["khadija", 22];
//4. Crée un enum Role { User, Admin, SuperAdmin } et affecte-lui une valeur.
var Role;
(function (Role) {
    Role[Role["User"] = 0] = "User";
    Role[Role["Admin"] = 1] = "Admin";
    Role[Role["SuperAdmin"] = 2] = "SuperAdmin";
})(Role || (Role = {}));
var role = Role.User;
console.log("Valeur numérique de Admin :", Role.Admin); // 1
console.log("Nom de la valeur role :", Role[role]); // "User"
