/* A number is a perfect square, or a square number, if it is the square number of a positive integer. FOr example, 25 is a square number because 5^2 = 25. It is also an odd square.

The first 5 square numbers are 1, 4, 9, 16, 25, and the sum of the odd squares is 1 + 9 + 25 = 35

Among the first 749 thousand square numbers, what is the sum of all the odd squares?*/

function SumofOddSquares (constraint) {

    
    let result = BigInt(0);
    

    

    for (let i = 1; i < constraint; i+=2) {
        
        result = result + BigInt(i**2);
    }
            

    return result;

};

console.log(SumofOddSquares(749000))