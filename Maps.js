// Creating maps.
const employees = new Map();
// adding objects since map doesn't built on ready variable values like set.

employees.set( 'james.parkes@udacity.com', {
    firstName: 'James',
    lastName: 'Parkes',
    role: 'Content Developer'
})
employees.set( 'julia@udacity.com', {
    firstName: 'Julia',
    lastName: 'Van Cleve',
    role: 'Content Developer'
})
employees.set( 'richard@udacity.com', {
    firstName: 'Richard',
    lastName: 'Kalehoff',
    role: 'Content Developer'
})
console.log(employees)