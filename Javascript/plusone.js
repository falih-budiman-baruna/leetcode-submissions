/* You are given a large integer represented as an integer array digits, where each digits[i] is the ith digit of the integer. 
The digits are ordered from most significant to least significant in left-to-right order. 
The large integer does not contain any leading 0's.

Increment the large integer by one and return the resulting array of digits.*/

function plusOne (digits) {
    let joinedArr = BigInt(digits.join(''));
    joinedArr = joinedArr + 1n;
    let result = joinedArr.toString().split("").map(Number);

    return result; 
}

console.log(plusOne([9,1,4,2]));