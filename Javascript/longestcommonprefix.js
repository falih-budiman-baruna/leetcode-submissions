/*Write a function to find the longest common prefix string amongst an array of strings.

If there is no common prefix, return an empty string "".*/

function longestCommonPrefix (strs) {
    const firstStr = strs[0]; //takes out first string of array
    const firstStrArr = firstStr.split(''); //splits the first string into individual characters within an array

    //iterate through each character of the first string, i is the character index
    for (let i = 0; i < firstStrArr.length; i++) {

        //compare current character position across other strings (which is why j starts at 1, AKA the second string of strs)
        for (let j = 1; j < strs.length; j++) {
            
            //checks to see if current string is shorter than current position OR if the character at current position doesnt match the first string

            if(strs[j].length <= i || strs[j][i] != firstStrArr[i]) {       //strs[i][j], i is the individual strings of the strs array, 
                                                                            //j is the individual characters within said string 
                
                if (strs[1][0] != firstStrArr[0]) return ""; //if there is no characters between the strings that actually match (compare first string's first character with second string's first character), return a blank string

                //if any of the checks above are fulfilled, stop iterating and return common prefix found based on portion of first string
                return strs[0].substr(0, i);
            }

        }
    }

    //if all characters of the first string are found without mismatch, the entire first string is the common prefix
    return strs[0];

    
}

console.log(longestCommonPrefix(["flower","flower","flower","flower"]));