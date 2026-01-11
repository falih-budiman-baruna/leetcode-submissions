/* Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same.

Consider the number of unique elements in nums to be k​​​​​​​​​​​​​​. After removing duplicates, return the number of unique elements k.

The first k elements of nums should contain the unique numbers in sorted order. The remaining elements beyond index k - 1 can be ignored.

Custom Judge:

The judge will test your solution with the following code:

int[] nums = [...]; // Input array
int[] expectedNums = [...]; // The expected answer with correct length

int k = removeDuplicates(nums); // Calls your implementation

assert k == expectedNums.length;
for (int i = 0; i < k; i++) {
    assert nums[i] == expectedNums[i];
}
If all assertions pass, then your solution will be accepted.

*/

function removeDuplicates(nums) {
    if (nums.length === 0) {
        return 0;
    }

    //the goal is to not only reduce the sorted array to remove any duplicates (within the nums array, NOT WITHIN ANOTHER ARRAY) (MAKING A NEW ARRAY WOULDNT WORK), but also return the amount of unique elements of num
    //because of this, the method is to use two pointers as a way to do the comparison and replacement
    //pointer 1 (i) acts as where the replacing happens
    //pointer 2 (j) acts as the number to get compared to the previous number


    i = 1; //i starts at 1 because the first element (nums[0] is always unique)
    //no conditionals for i's iteration

    
    for (let j = 1; j < nums.length; j++) { //iterates through the entirety of the nums array
    

        if (nums[j] != nums[i-1]) { //checks to see if the current number is different from the number that could be replaced. if it's different...

        nums [i] = nums[j]; //replaces nums[i] with nums [j]
        i++; //value of i gets iterated -> position for where the replacement would happen

        } //if they're the same value, nothing happens
        
        //this means there could be cases where j gets iterated, but not i, as i is mainly used to point towards the amount of unique elements of nums

        

    } 

    return i; //i is the k value. the amount of unique elements within nums.

    

};