// 1. Fonction générique identity
function identity(value) {
    return value;
}
// Test identity
console.log("identity<string>:", identity("Hello"));
console.log("identity<number>:", identity(42));
// 2. Fonction générique getFirst
function getFirst(arr) {
    return arr[0];
}
// Test getFirst
console.log("getFirst<string>:", getFirst(["apple", "banana", "cherry"]));
console.log("getFirst<number>:", getFirst([10, 20, 30]));
// 3. Classe générique Repository
var Repository = /** @class */ (function () {
    function Repository() {
        this.items = [];
    }
    Repository.prototype.add = function (item) {
        this.items.push(item);
    };
    Repository.prototype.remove = function (item) {
        this.items = this.items.filter(function (i) { return i !== item; });
    };
    Repository.prototype.getAll = function () {
        return this.items;
    };
    return Repository;
}());
// Test Repository
var numberRepo = new Repository();
numberRepo.add(1);
numberRepo.add(2);
numberRepo.add(3);
console.log("Repository<number> after add:", numberRepo.getAll());
numberRepo.remove(2);
console.log("Repository<number> after remove 2:", numberRepo.getAll());
var stringRepo = new Repository();
stringRepo.add("A");
stringRepo.add("B");
console.log("Repository<string>:", stringRepo.getAll());
// Test ApiResponse
var response1 = { data: [1, 2, 3] };
var response2 = { data: "Success", error: undefined };
console.log("ApiResponse<number[]>:", response1);
console.log("ApiResponse<string>:", response2);
