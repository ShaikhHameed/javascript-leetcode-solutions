/*
You are given the heads of two sorted linked lists list1 and list2.
Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.
Return the head of the merged linked list.

*/

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */


// Brute force approach (My Solution - NO AI help)
var mergeTwoLists = function(list1, list2) {
    let arr =[];
    while(list1!==null || list2!==null){
        if(list1!==null){
            arr.push(list1.val);
            list1 =list1.next
        };
        if(list2!==null){
            arr.push(list2.val);
            list2 =list2.next
        };
    }
    const sortedArr = arr.sort((a,b)=>a-b);
    const nodes = new ListNode(0);
    let current = nodes;
    let index =0;
    while(current && index<sortedArr.length){
        current.next = new ListNode(sortedArr[index]);
        current = current.next;
        index++;
    }
    return nodes.next;

};

// Optimized Approach (Not Array Manipulation)
var mergeTwoLists = function(list1, list2) {
    const nodes = new ListNode(0) 
    let p = nodes;
    while(list1 && list2){
        // compare current item of list1 with list 2 item and insert into nodes if lesser value.
        if(list1.val <= list2.val){
            p.next = list1;
            list1 = list1.next;
        }
        else{
            p.next = list2;
            list2 = list2.next;
        }
        p = p.next;
    }
    // Insert remaining nodes 
    if(list1){
        p.next = list1;
    }
    if(list2){
        p.next = list2;
    }
    return nodes.next;
}