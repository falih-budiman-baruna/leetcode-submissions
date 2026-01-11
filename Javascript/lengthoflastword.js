/* Given a string s consisting of words and spaces, return the length of the last word in the string.

A word is a maximal substring consisting of non-space characters only.*/

function lengthOfLastWord (s) {
    const wordsArr = s.match(/\w+/g); //uses match and regex \w+ (indicator for words) to find all words (excluding punctuation) and split them into individual words within one array
    const lastWord = wordsArr.at(-1); //extracts the last array entry/last word of the string

    const lastWordArr = lastWord.split(""); //splits each individual character of the word into an array

    return lastWordArr.length; //returns array length of the word

   



}

console.log(lengthOfLastWord("   fly me   to   the moon  "));