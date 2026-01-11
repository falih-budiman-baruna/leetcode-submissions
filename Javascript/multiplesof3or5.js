/* if we list all the natural numbers below 10 that are multiples of 3 or 5, we get 3 , 5, 6, and 9. the sum of these multiples is 23

find the sum of all multiples of 3 or 5 below 1000*/

function Multiplesof3or5 (constraint) {

    let x = 3;
    let y = 5;
    let result = 0;
    

   
    for (let i = 1; i < constraint; i++) {
        if (i % x == 0) {
            result = result+i;
        } else if (i % y == 0) {
            result = result+i;
        } else {
            continue;
        }
    }
            

    return result;

};

console.log(Multiplesof3or5(1000))