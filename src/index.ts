// Basic Types
let id: number = 5
let company: string = 'Gimna';
let isPublished: boolean = true;
let x: any = 'GK';


let ids: number[] = [1,2,3,4,5];
let arr: any[] = [1,"Gimna",true]


// Tuple
let person: [number, string, boolean] = [1,'Gimna',true]

// Tuple Arr
let employee:[number, string][]

employee = [
    [1,'GIMNA'],
    [2,'KAVISHKA'],
    [3,'GK']
]

// Union
// let pid: string | number = 22
let pid: string | number;

pid = 22;

// enum
enum Direction1 {
    Up,
    Down,
    Left,
    Right
}

enum Direction2 {
    Up = 1,
    Down,
    Left,
    Right
}

enum Direction3 {
    Up = 'Up',
    Down = 'Down',
    Left = 'Left',
    Right = 'Right'
}

// console.log(Direction1.Up)
// console.log(Direction2.Up)
console.log(Direction3.Up)
// console.log("ID" + id)

// Objects
type User = {
    id: number,
    name: string
}

const user: User = {
    id: 1,
    name:'GIMNA'
}

// Type Assertion
let cid:any  = 1;

let customerId = cid as number

// Functions
function addNum(x:number,y:number) : number{
    return x + y;
}


console.log(addNum(1,2))

// Void
function log(message: string | number):void{
    console.log(message)
}

log("Hi")

// Interfaces
interface UserInterface {
    id: number
    name : string
}

const user1: UserInterface = {
    id:1,
    name: 'John'
}

// // Can be done
// type Point = number | string
// const p1: Point = 1

// //  Cannot be done
// interface Point = number | string
// const p1: Point = 1


interface UserInterface1 {
    id: number
    name : string
    age?: number
}

const user2: UserInterface1 = {
    id:1,
    name: 'John'
}

user2.id = 5


// interface UserInterface2 {
//     readonly id: number
//     name : string
//     age?: number
// }

// const user3: UserInterface2 = {
//     id:1,
//     name: 'John'
// }

// user3.id = 5


interface MathFunc {
    (x:number, y:number) : number
}

const add:MathFunc = (x:number,y:number) : number=>x + y;
const sub:MathFunc = (x:number,y:number) : number=>x - y;

// Classes
// class Person {
//     protected id: number
//     name : string
//     constructor(id: number, name : string){
//         this.id = id;
//         this.name = name;
//     }

//     register(){
//         return `Username ${this.name} registered !`
//     }
// }

// const brad = new Person(1,'Brad')
// const mike = new Person(2,'Mike')

// console.log(brad.register())


interface PersonInterface {
    id:number
    name:string
    register(): string

}


class Person implements PersonInterface{
    id: number
    name : string
    constructor(id: number, name : string){
        this.id = id;
        this.name = name;
    }

    register(){
        return `Username ${this.name} registered !`
    }
}

const brad = new Person(1,'Brad')
const mike = new Person(2,'Mike')

console.log(brad.register())


// Extends Class - sib classes
class Employee extends Person {
    position: string

    constructor(id:number, name:string, position:string){
        super(id,name)
        this.position = position
    }
}

const emp = new Employee(3,'Shawn','Developer')

console.log(emp.name)
console.log(emp.register())

// Generics
// function getArray(items:any[]): any[]{
//     return new Array().concat(items)
// }


function getArray<T>(items:T[]): T[]{
    return new Array().concat(items)
}

let numArray = getArray<number>([1,2,3,4])
let strArray = getArray<string>(['hello','john'])

strArray.push('Hellow')
