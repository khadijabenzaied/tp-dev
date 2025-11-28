"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var ApiService_1 = require("./services/ApiService");
var Library_1 = require("./services/Library");
var Repository_1 = require("./utils/Repository");
var Person_1 = require("./models/Person");
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var bookRepo, userRepo, library, booksFromApi, user1, admin1, bookToBorrow, bookToRemove;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log("Starting library demo...");
                    bookRepo = new Repository_1.Repository();
                    userRepo = new Repository_1.Repository();
                    library = new Library_1.Library(bookRepo, userRepo);
                    return [4 /*yield*/, ApiService_1.ApiService.fetchBooks()];
                case 1:
                    booksFromApi = _a.sent();
                    booksFromApi.forEach(function (b) { return library.addBook(b); });
                    console.log("Books loaded from API:", library.getAllBooks().length);
                    user1 = new Person_1.User(100, "Mohamed Lassoued");
                    admin1 = new Person_1.Admin(1, "SuperAdmin", ["manage_books", "manage_users"]);
                    library.addUser(user1);
                    library.addUser(admin1);
                    // 3) Rechercher
                    console.log("Search for 'Clean':", library.searchByTitle("Clean"));
                    bookToBorrow = library.getAllBooks()[0];
                    console.log("Borrowing book id=".concat(bookToBorrow.id, " by user ").concat(user1.name, "..."));
                    library.borrowBook(bookToBorrow.id, user1.id);
                    console.log("Available books after borrow:", library.listAvailableBooks().length);
                    console.log("Current loans:", library.getLoans());
                    // 5) Retourner le livre
                    library.returnBook(bookToBorrow.id);
                    console.log("Available books after return:", library.listAvailableBooks().length);
                    bookToRemove = library.getAllBooks()[1];
                    console.log("Removing book id=".concat(bookToRemove.id, " by admin..."));
                    library.removeBook(bookToRemove.id, admin1);
                    console.log("Books remaining:", library.getAllBooks().length);
                    console.log("Demo finished.");
                    return [2 /*return*/];
            }
        });
    });
}
main().catch(function (err) {
    console.error("Error in demo:", err);
});
