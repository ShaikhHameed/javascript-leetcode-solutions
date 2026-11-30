
/*
Given a string s, find the length of the longest substring without duplicate characters.
*/

/**
 * @param {string} s
 * @return {number}
 */

var lengthOfLongestSubstring = function(s) {
    let left =0;
    let maxLength =0;
    const seen = new Map();
    for(let i=0;i<s.length;i++){
        const char = s[i];
        if(seen.has(char) && seen.get(char)>=left){
            left = seen.get(char)+1;
        }
        seen.set(char,i);
        maxLength = Math.max(maxLength, i-left+1);
    }
    return maxLength;
};