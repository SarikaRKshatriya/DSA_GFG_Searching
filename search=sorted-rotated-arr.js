/*Given a sorted and rotated array arr[] of distinct elements, find the index of given key in the array. If the key is not present in the array, return -1.

Examples:  

Input: arr[] = [5, 6, 7, 8, 9, 10, 1, 2, 3], key = 3
Output: 8
Explanation: 3 is present at index 8.*/
function search(arr, key) {
    let low = 0;
    let high = arr.length - 1;  
    while (low <= high) {
        let mid = Math.floor((low + high) / 2); 
        if (arr[mid] === key) {
            return mid; 
        }
        if (arr[low] <= arr[mid]) {
            if (key >= arr[low] && key < arr[mid]) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        } else {
            if (key > arr[mid] && key <= arr[high]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
    }   
    return -1;
}
// Driver Code
let arr = [5, 6, 7, 8, 9, 10, 1, 2, 3];
let key = 3;
let result = search(arr, key);
console.log("Element found at index:", result);
