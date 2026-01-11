/*A palindromic number reads the same both ways. The largest palindrome made from the product of two 2-digit numbers is 9009 =91 ×99.

Find the largest palindrome made from the product of two 3-digit numbers.*/

function largestPalindromeProduct () {
/*
let largest = 0;
let palindromeStack = [];

for (let i = 100; i < 1000; i++) {
    for (let j = 100; j < 1000; j++) {
        let product = i * j;
        let prodString = product.toString();
        let prodStringReverse = prodString.split('').reverse().join('');


        if (prodString === prodStringReverse && product > largest) {
            palindromeStack.push(product);

        }
    }
}

result = Math.max(...palindromeStack);
console.log(palindromeStack);
return result;

*/
let i = 100;

let result = 0;
let largest = 0;
let palindromeStack = [];

while (i < 1000) {

    let j = 100;
    while (j < 1000) {

        let product = i * j;
        let prodString = product.toString();
        let prodStringReverse = prodString.split('').reverse().join('');

        if (prodString === prodStringReverse && product > largest) {
            palindromeStack.push(product);
            
        }
        
        j++;


    }

    i++;
}

result = Math.max(...palindromeStack);
console.log(palindromeStack);
return result;


}

console.log(largestPalindromeProduct());