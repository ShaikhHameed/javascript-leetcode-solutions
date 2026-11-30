/*
Given a sorted array of distinct integers and a target value, return the index if the target is found. 
If not, return the index where it would be if it were inserted in order.
You must write an algorithm with O(log n) runtime complexity.
*/

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */

// My Solution. pretty self explanatory
var searchInsert = function(nums, target) {
    if(!nums.includes(target)){
        nums.push(target);
        nums = nums.sort((a,b)=>a-b);
    }
    return nums.indexOf(target); 
};

// Binary Search Solution
var searchInsert = function(nums, target){
    let left =0;
    let right = nums.length-1;
    while(left<=right){
        let mid = left + Math.floor((right-left)/2);
        if(nums[mid]===target){
            return mid;
        }
        else if(nums[mid]< target){
            left = mid+1;
        }
        else{
            right + mid-1;
        }
    }
    return left;
}

