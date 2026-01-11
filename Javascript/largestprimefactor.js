/*The prime factors of 13195 are 5,7,13 and 29.

What is the largest prime factor of the number 600851475143?*/

function largestPrimeFactor (input) {

    let largestPrime = -1;
    let primeStack = [];
    let i = 2;

    while ( i <= input) {

        if (input % i == 0) {
            primeStack.push(i);
            input = input / i;
            
        } else {
        i++;
    }

    }
    console.log(primeStack);
    largestPrime = primeStack.at(-1);
    return largestPrime;

}

console.log(largestPrimeFactor(600851475143));
