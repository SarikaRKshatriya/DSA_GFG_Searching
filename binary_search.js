/*Given a sorted array arr[] of n elements, write a function to search a given element x in arr[] and return the index of x in the array. Consider array is 0 base index.

Examples: 

Input: arr[] = {10, 20, 30, 50, 60, 80, 110, 130, 140, 170}, x = 110
Output: 6
Explanation: Element x is present at index 6. */
function binarySearch(arr, x) {
    let left = 0;
    let right = arr.length - 1; 
    while (left <= right) {
        let mid = Math.floor(left + (right - left) / 2);            
        if (arr[mid] === x) {
            return mid; 
        }           
        if (arr[mid] < x) {     
            left = mid + 1;
        } else {    
            right = mid - 1;
        }       
    }   
    return -1;  
}   
// Driver Code
let arr = [10, 20, 30, 50, 60, 80, 110, 130, 140, 170];
let x = 110;
let result = binarySearch(arr, x);
console.log("Element found at index:", result);