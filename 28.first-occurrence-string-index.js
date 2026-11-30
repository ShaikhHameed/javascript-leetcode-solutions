/*
Given two strings needle and haystack, return the index of the first occurrence of needle in haystack, 
or -1 if needle is not part of haystack.
*/

/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */

// Sliding Window technique
var strStr = function (haystack, needle) {
    let hL = haystack.length; // for loop limit
    let nL = needle.length; // substring check limit
    for (let i = 0; i < hL; i++) {
        if (haystack.substring(i, i + nL) === needle) {
            return i;
        }
    }
    return -1
};


// Native JS Solution (Much Faster)
var strStr = function (haystack, needle) {
    return haystack.indexOf(needle);
}