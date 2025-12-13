// 1. Classe Person
class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

// Test Person
const p = new Person("Khadija", 22);
p.greet(); 

// 2. Classe Student qui hérite de Person
class Student extends Person {
    school: string;

    constructor(name: string, age: number, school: string) {
        super(name, age);
        this.school = school;
    }

    greet() {
        console.log(`Hello, I am ${this.name}, ${this.age} years old, and I study at ${this.school}.`);
    }
}

// Test Student
const s = new Student("Ali", 20, "Isamm");
s.greet(); 

// 3. Classe abstraite Shape
abstract class Shape {
    abstract area(): number;
}

// Circle
class Circle extends Shape {
    rayon: number;
    constructor(r: number) {
        super();
        this.rayon = r;
    }
    area(): number {
        return Math.PI * this.rayon * this.rayon;
    }
}

// Rectangle
class Rectangle extends Shape {
    width: number;
    height: number;

    constructor(width: number, height: number) {
        super();
        this.width = width;
        this.height = height;
    }

    area(): number {
        return this.width * this.height;
    }
}

// Test Shape
const c = new Circle(3);
console.log("Circle area:", c.area()); 

const r = new Rectangle(4, 5);
console.log("Rectangle area:", r.area()); 

// 4. Interface Drivable et classe Car
interface Drivable {
    drive(): void;
}

class Car implements Drivable {
    marque: string;

    constructor(marque: string) {
        this.marque = marque;
    }

    drive(): void {
        console.log(`${this.marque} is driving`);
    }
}

// Test Car
const car = new Car("KIA");
car.drive(); 
