// Creating set.

// const games = new Set([1,2,3,4,4,4,5,5,6,6]);
// games.add(7,8)
// // games.delete(40)
// // games.clear();

// // Using default iterator.
// const iterator = games.values()
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());

// /// Using for of loop.
// for(const game of games){
//     console.log(game)
// }

// Looping set of colors.
// const colors = new Set(['red', 'orange', 'yellow', 'green', 'blue', 'violet', 'brown', 'black']);
// const iterator = colors.values();
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())
// console.log(iterator.next())

// Set exercise question.
const myFavoriteFlovors = new Set([]);
myFavoriteFlovors.add('chocolate chip')
myFavoriteFlovors.add('cookies and cream')
myFavoriteFlovors.add('strawberry')
myFavoriteFlovors.add('vanilla');
myFavoriteFlovors.delete('strawberyy');

console.log(myFavoriteFlovors)