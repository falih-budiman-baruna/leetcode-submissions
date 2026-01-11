/*Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:

Open brackets must be closed by the same type of brackets.
Open brackets must be closed in the correct order.
Every close bracket has a corresponding open bracket of the same type.*/

function isValid (s) {
 let parenthesesStack = []; //initializes the stack needed for the valid parentheses check
 const parenthesesMap = {
    ')':'(',
    ']':'[',
    '}':'{'
 } //mapping that would be called when a closed bracket happens

 for (let char = 0; char < s.length; char++) { //iterates through the character length of s

    if(Object.values(parenthesesMap).includes(s[char])) { //Object.values is used to check the available values (right side) of the map 
        parenthesesStack.push(s[char]);
    } else if (parenthesesMap.hasOwnProperty(s[char])) { //hasOwnProperty is used to see if parenthesesMap has a key of s'es iterated character (as in, the closing brackets ), }, or ]). if true...

      if (!parenthesesStack.length || parenthesesMap[s[char]] !== parenthesesStack.pop()) { //if the length of the parentheses is not empty OR the value of the closing bracket's key does not match. If they apply
         return false;
      }

    }

   
 }
return parenthesesStack.length === 0; //if resulting stack is empty, return true

}

console.log(isValid("()"))