/*
The string "PAYPALISHIRING" is written in a zigzag pattern on a given number of rows like this: 
(you may want to display this pattern in a fixed font for better legibility)
P   A   H   N
A P L S I I G
Y   I   R
And then read line by line: "PAHNAPLSIIGYIR"
Write the code that will take a string and make this conversion given a number of rows:
string convert(string s, int numRows);
*/

/**
 * @param {string} s
 * @param {number} numRows
 * @return {string}
 */
var convert = function(s, numRows) {
    if(numRows===1 || s.length <=numRows) return s;
    const rows = Array.from({length:numRows}, ()=>[]);
    let current = 0;
    let goingDown =false;
    for(const num of s){
        rows[current].push(num);
        if(current===0 || current===numRows.length-1){
            goingDown = !goingDown;
        }
        current+= goingDown?1:-1;
    }
    return rows.flat().join("");
}