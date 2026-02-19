/*Given a sorted array arr[] and an integer target, find the number of occurrences of target in given array.
Use binary search to find the first and last occurrence of target in arr[] and return the count of occurrences.
Examples:

Input: arr[] = [1, 1, 2, 2, 2, 2, 3], target = 2
Output: 4
Explanation: 2 occurs 4 times in the given array.*/
function countOccurrences(arr, target) {
    function binarySearch(findFirst) {
        let left = 0;
        let right = arr.length - 1;
        let result = -1;
        while (left <= right) {
            let mid = Math.floor(left + (right - left) / 2);    
            if (arr[mid] === target) {
                result = mid;
                console.log("Found target at index:", mid);
                if (findFirst) {
                    right = mid - 1; // Search in the left half
                } else {
                    left = mid + 1; // Search in the right half
                }
            } else if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        return result;
    }
    let firstOccurrence = binarySearch(true);
    if (firstOccurrence === -1) {
        return 0; // Target not found in the array
    }       
    let lastOccurrence = binarySearch(false);
    console.log("First occurrence at index:", firstOccurrence);
    console.log("Last occurrence at index:", lastOccurrence);
    return lastOccurrence - firstOccurrence + 1;
}
// Driver Code
let arr = [1, 1, 2, 2, 2, 2, 3];
let target = 2;
let result = countOccurrences(arr, target);
console.log("Number of occurrences of", target, "is:", result);

