var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// 1. Classe Person
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        console.log("Hello, my name is ".concat(this.name, " and I am ").concat(this.age, " years old."));
    };
    return Person;
}());
// Test Person
var p = new Person("Khadija", 22);
p.greet();
// 2. Classe Student qui hérite de Person
var Student = /** @class */ (function (_super) {
    __extends(Student, _super);
    function Student(name, age, school) {
        var _this = _super.call(this, name, age) || this;
        _this.school = school;
        return _this;
    }
    Student.prototype.greet = function () {
        console.log("Hello, I am ".concat(this.name, ", ").concat(this.age, " years old, and I study at ").concat(this.school, "."));
    };
    return Student;
}(Person));
// Test Student
var s = new Student("Ali", 20, "Isamm");
s.greet();
// 3. Classe abstraite Shape
var Shape = /** @class */ (function () {
    function Shape() {
    }
    return Shape;
}());
// Circle
var Circle = /** @class */ (function (_super) {
    __extends(Circle, _super);
    function Circle(r) {
        var _this = _super.call(this) || this;
        _this.rayon = r;
        return _this;
    }
    Circle.prototype.area = function () {
        return Math.PI * this.rayon * this.rayon;
    };
    return Circle;
}(Shape));
// Rectangle
var Rectangle = /** @class */ (function (_super) {
    __extends(Rectangle, _super);
    function Rectangle(width, height) {
        var _this = _super.call(this) || this;
        _this.width = width;
        _this.height = height;
        return _this;
    }
    Rectangle.prototype.area = function () {
        return this.width * this.height;
    };
    return Rectangle;
}(Shape));
// Test Shape
var c = new Circle(3);
console.log("Circle area:", c.area());
var r = new Rectangle(4, 5);
console.log("Rectangle area:", r.area());
var Car = /** @class */ (function () {
    function Car(marque) {
        this.marque = marque;
    }
    Car.prototype.drive = function () {
        console.log("".concat(this.marque, " is driving"));
    };
    return Car;
}());
// Test Car
var car = new Car("KIA");
car.drive();
