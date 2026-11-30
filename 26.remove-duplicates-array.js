/*
Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same.
Consider the number of unique elements in nums to be k​​​​​​​​​​​​​​. After removing duplicates, return the number of unique elements k.
The first k elements of nums should contain the unique numbers in sorted order. The remaining elements beyond index k - 1 can be ignored.
*/

/**
 * @param {number[]} nums
 * @return {number}
 */

// My Solution 
var removeDuplicates = function(nums) {
    return [...new Set(nums)]; // leetcode wont accept it for some reasons. beacuse it returns exactly what its excpecting.
};

// New Solution without SET
var removeDuplicates = function(nums){
    const stack = [];
    for(const num of nums){
        if(!stack.includes(num)){
            stack.push(num)
        }
    }
    return stack;
}


/* Finally Undertood the question. it wants to mutate the array frrom arguments not create a new array or return any array.
It wants us to mutate the array bring the unique values to the left side by mutating it.
return the number "k" which is basically the number of number to splice the array to.

for eg: 
if input is [1,1,2], the array which will be mutated will be [1,2,2] and the 'K' will be "2" so.. splice(0,k) will be [1,2] 
(The array will be sliced in the test case environment.) The question was confusing as fuck.
*/ 

// The REAL Solution
var removeDuplicates = function(nums) {
    let k = 1 // initialize by default. First item must be unique anyways
    // lets mutate the original array
    for(let i=1; i<nums.length;i++){
        if(nums[i]!==nums[i-1]){
            nums[k] = nums[i];
            k++
        }
    }
    return k // return the number to which the array need to be trimmed.
}
