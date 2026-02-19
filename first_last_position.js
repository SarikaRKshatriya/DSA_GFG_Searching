/*Given a sorted array arr[] with possibly some duplicates, the task is to find the first and last occurrences of an element x in the given array.

Note: If the number x is not found in the array then return both the indices as -1.

Examples: 

Input : arr[] = [1, 3, 5, 5, 5, 5, 67, 123, 125], x = 5
Output : 2 5
Explanation: First occurrence of 5 is at index 2 and last occurrence of 5 is at index 5*/
function firstAndLastPosition(arr, x) {
    let first = -1;
    let last = -1;  
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === x) {
            if (first === -1) {
                first = i;
            }
            last = i;
        }   
    }  
    return [first, last];
}   
// Driver Code                  
let arr = [1, 3, 5, 5, 5, 5, 67, 123, 125];
let x = 5;
let result = firstAndLastPosition(arr, x);
console.log("First occurrence of", x, "is at index:", result[0]);
console.log("Last occurrence of", x, "is at index:", result[1]);    


// Function for finding first and last occurrence of x
function search(arr, x, findStart) {
    
    let n = arr.length;
    
    // Initialize low and high index
    let low = 0, high = n - 1;
    
    // Initialize the index
    let ind = -1;
    
    // Find occurrence of x
    while (low <= high) {
        
        // Find the mid index
        let mid = Math.floor((low + high) / 2);
        
        // If x is equal to arr[mid]
        if (x === arr[mid]) {
            ind = mid;
            if (findStart)
                high = mid - 1;
            else
                low = mid + 1;
        }
        // If x is less than arr[mid],
        // then search in the left subarray
        else if (x < arr[mid])
            high = mid - 1;
        // If x is greater than arr[mid],
        // then search in the right subarray
        else
            low = mid + 1;
    }
    
    return ind;
}
 
function find(arr, x) {
    let n = arr.length;
    
    // return index of first occurrence
    let first = search(arr, x, true);
    
    // return index of last occurrence
    let last = search(arr, x, false);
    
    let res = [first, last];
    return res;
}
 
// let arr = [1, 3, 5, 5, 5, 5, 67, 123, 125];
// let x = 5;
// let res = find(arr, x);
// console.log(res[0] + " " + res[1]);
