/* Given an integer x, return true if x is a palindrome, and false otherwise.*/

public class Solution {
    public bool IsPalindrome(int x) {
        
        List<int> palindromeList_LeftRight = new List<int>();

        if (x > 0) {

            
            while (x > 0) {
            palindromeList_LeftRight.Add(x % 10); //input the last digit onto list
            x = x / 10; //delete last digit from input
            }

            List<int> palindromeList_RightLeft = new List<int> (palindromeList_LeftRight); //copies the list from LeftRight
            palindromeList_LeftRight.Reverse();

            if (palindromeList_RightLeft.SequenceEqual(palindromeList_LeftRight)) { //if both lists are the exact same...
                return true;
            } else {
                return false;
            }
            

            



        } else {
            return false;
        }



        

    }
}