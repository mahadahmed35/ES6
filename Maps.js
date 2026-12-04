// // Creating maps.
// const employees = new Map();
// // adding objects since map doesn't built on ready variable values like set.

// employees.set( 'james.parkes@udacity.com', {
//     firstName: 'James',
//     lastName: 'Parkes',
//     role: 'Content Developer'
// })
// employees.set( 'julia@udacity.com', {
//     firstName: 'Julia',
//     lastName: 'Van Cleve',
//     role: 'Content Developer'
// })
// employees.set( 'richard@udacity.com', {
//     firstName: 'Richard',
//     lastName: 'Kalehoff',
//     role: 'Content Developer'
// })

// // Deleting object inside map.
// employees.delete('julia@udacity.com');
// employees.delete('richard@udacity.com');

// // .clear method to clear everything.
// employees.clear()
// console.log(employees)


// Members map example.

// const members = new Map();

// members.set('Evelyn', 75.68);
// members.set('Liam', 20.16);
// members.set('Sophia', 0);
// members.set('Marcus', 10.25);

// console.log(members.has('Xavier'));
// console.log(members.has('Marcus'));
// console.log(members.get('Marcus'));
// console.log(members.size);
// console.log(members);

// Student names and ages.
// const students = new Map();

// students.set('name', "mo", 
//     'age', 20);
// console.log(students);

// Looping through maps.
// const members = new Map();

// members.set('Evelyn', 75.68);
// members.set('Liam', 20.16);
// members.set('Sophia', 0);
// members.set('Marcus', 10.25);

// let iteratorObjForKeys = members.keys();
// iteratorObjForKeys.next()
// iteratorObjForKeys.next()
// iteratorObjForKeys.next()

// console.log(members);

// Classes, maps, and constructor function working together.
class student {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

// Create student objects
const student1 = new student('mo', 20);
const student2 = new student('Ahmed', 23);


// Store those objects inside a Map.

const students = new Map();

students.set(101, student1);
students.set(102, student2);

console.log(students.get(101).name);