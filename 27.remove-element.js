/*
Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. The order of the elements may be changed. Then return the number of elements in nums which are not equal to val.

Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things:

Change the array nums such that the first k elements of nums contain the elements which are not equal to val. The remaining elements of nums are not important as well as the size of nums.
Return k.

*/


/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */


/*
    remove elments where they are equal to val from array.
    return the 'K' which is the number of elemen ts to keep while splicing the array.
*/


var removeElement = function(nums, val) {
    let k =0; // its possible that every element might be equal to val so, 0
    for(let i=0; i<nums.length;i++){
        if(nums[i]!==val){
            nums[k] = nums[i] // this will replace the previous element if it was the val
            k++;
        }
    }
    return k // return the number of valid elements
};