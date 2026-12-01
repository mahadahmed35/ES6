// Symbol is new primitive data type, and it helps us to give identifier for looking same properties.
// const bowl = {
//     'apple': { color: 'red', weight: 136.078},
//     'banana': { color: 'yellow', weight: 183.151},
//     'orange': { color: 'orange', weight: 170.097},
//     'banana': { color: 'yellow', weight: 176.845}
// };
// console.log(bowl);

// Using Sybol.
// const bowl = {
//    [Symbol('apple')]: { color: 'red', weight: 136.078},
//     [Symbol('banana')]: { color: 'yellow', weight: 183.151},
//    [Symbol('orange')]: { color: 'orange', weight: 170.097},
// [Symbol('banana')]: { color: 'yellow', weight: 176.845}
// };
// console.log(bowl);

//
// const id1 = Symbol("id");
// const id2 = Symbol("id");

// const user = {
//     [id1]: 101,
//     [id2]: "developer-identifier"
// };

// console.log(user[id1]); // 101
// console.log(user[id2]); // developer-identifier
// console.log(id1 !== id2);
// const mySymbol = Symbol();
// console.log(typeof mySymbol);

// Creating Symbols.
const mo = Symbol('mo');
console.log(mo)