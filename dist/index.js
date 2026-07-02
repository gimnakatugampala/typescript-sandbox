"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Basic Types
let id = 5;
let company = 'Gimna';
let isPublished = true;
let x = 'GK';
let ids = [1, 2, 3, 4, 5];
let arr = [1, "Gimna", true];
// Tuple
let person = [1, 'Gimna', true];
// Tuple Arr
let employee;
employee = [
    [1, 'GIMNA'],
    [2, 'KAVISHKA'],
    [3, 'GK']
];
// Union
// let pid: string | number = 22
let pid;
pid = 22;
// enum
var Direction1;
(function (Direction1) {
    Direction1[Direction1["Up"] = 0] = "Up";
    Direction1[Direction1["Down"] = 1] = "Down";
    Direction1[Direction1["Left"] = 2] = "Left";
    Direction1[Direction1["Right"] = 3] = "Right";
})(Direction1 || (Direction1 = {}));
var Direction2;
(function (Direction2) {
    Direction2[Direction2["Up"] = 1] = "Up";
    Direction2[Direction2["Down"] = 2] = "Down";
    Direction2[Direction2["Left"] = 3] = "Left";
    Direction2[Direction2["Right"] = 4] = "Right";
})(Direction2 || (Direction2 = {}));
var Direction3;
(function (Direction3) {
    Direction3["Up"] = "Up";
    Direction3["Down"] = "Down";
    Direction3["Left"] = "Left";
    Direction3["Right"] = "Right";
})(Direction3 || (Direction3 = {}));
// console.log(Direction1.Up)
// console.log(Direction2.Up)
console.log(Direction3.Up);
const user = {
    id: 1,
    name: 'GIMNA'
};
// Type Assertion
let cid = 1;
let customerId = cid;
// Functions
function addNum(x, y) {
    return x + y;
}
console.log(addNum(1, 2));
// Void
function log(message) {
    console.log(message);
}
log("Hi");
const user1 = {
    id: 1,
    name: 'John'
};
const user2 = {
    id: 1,
    name: 'John'
};
user2.id = 5;
const add = (x, y) => x + y;
const sub = (x, y) => x - y;
class Person {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    register() {
        return `Username ${this.name} registered !`;
    }
}
const brad = new Person(1, 'Brad');
const mike = new Person(2, 'Mike');
console.log(brad.register());
// Extends Class - sib classes
class Employee extends Person {
    position;
    constructor(id, name, position) {
        super(id, name);
        this.position = position;
    }
}
const emp = new Employee(3, 'Shawn', 'Developer');
console.log(emp.name);
console.log(emp.register());
// Generics
// function getArray(items:any[]): any[]{
//     return new Array().concat(items)
// }
function getArray(items) {
    return new Array().concat(items);
}
let numArray = getArray([1, 2, 3, 4]);
let strArray = getArray(['hello', 'john']);
strArray.push('Hellow');
//# sourceMappingURL=index.js.map