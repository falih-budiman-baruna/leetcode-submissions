/*Given an integer x, return true if x is a palindrome, and false otherwise.*/

function isPalindrome (x) {

let bool = false
let numString, numStringReverse;
    if (x < 0) {
        bool = false;
    } else {
        numString = x.toString();
        numStringReverse = numString.split('').reverse().join('');

        if (numString === numStringReverse) {
            bool = true;
            
        }
    }

    return bool;
};

console.log(isPalindrome(121));
console.log(isPalindrome(-121));
console.log(isPalindrome(10));