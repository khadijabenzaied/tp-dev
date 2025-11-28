// 1. Fonction générique identity
function identity<T>(value: T): T {
    return value;
}

// Test identity
console.log("identity<string>:", identity<string>("Hello"));
console.log("identity<number>:", identity<number>(42));

// 2. Fonction générique getFirst
function getFirst<T>(arr: T[]): T {
    return arr[0];
}

// Test getFirst
console.log("getFirst<string>:", getFirst<string>(["apple", "banana", "cherry"]));
console.log("getFirst<number>:", getFirst<number>([10, 20, 30]));

// 3. Classe générique Repository
class Repository<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    remove(item: T): void {
        this.items = this.items.filter(i => i !== item);
    }

    getAll(): T[] {
        return this.items;
    }
}

// Test Repository
const numberRepo = new Repository<number>();
numberRepo.add(1);
numberRepo.add(2);
numberRepo.add(3);
console.log("Repository<number> after add:", numberRepo.getAll());
numberRepo.remove(2);
console.log("Repository<number> after remove 2:", numberRepo.getAll());

const stringRepo = new Repository<string>();
stringRepo.add("A");
stringRepo.add("B");
console.log("Repository<string>:", stringRepo.getAll());

// 4. Interface générique ApiResponse
interface ApiResponse<T> {
    data: T;
    error?: string;
}

// Test ApiResponse
const response1: ApiResponse<number[]> = { data: [1, 2, 3] };
const response2: ApiResponse<string> = { data: "Success", error: undefined };

console.log("ApiResponse<number[]>:", response1);
console.log("ApiResponse<string>:", response2);

