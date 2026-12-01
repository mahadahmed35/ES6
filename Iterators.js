// const queue = {
//    name: "John", 
//    second: "Doe",
//    third:  "Edison"};

// console.log(typeof queue[Symbol.iterator]);

//Iterable and iterator example.
// const names = ["Ali", "Amina"];

// const worker = names[Symbol.iterator]();
// console.log(worker.next());
// console.log(worker.next());
// console.log(worker.next());

// Make the ticket machine iterable.
const ticketMachine = {
    [Symbol.iterator](){
        let ticket = 1;
        return {
            next(){
                if(ticket <=3){
                    return {
                        value: ticket++,
                        done: false
                    };
                }
                return{
                    value: undefined,
                    done: true,
                }
            }
        }
    }

};


for(const ticket of ticketMachine){
    console.log(ticket);
}