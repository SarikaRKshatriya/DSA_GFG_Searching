/*Given an array arr[] where no two adjacent elements are same, find the index of a peak element. An element is considered to be a peak element if it is strictly greater than its adjacent elements. If there are multiple peak elements, return the index of any one of them.

Note: Consider the element before the first element and the element after the last element to be negative infinity.
use binary search to find the index of a peak element in the given array.
Examples:

Input: arr[] = [1, 2, 4, 5, 7, 8, 3]
Output: 5
Explanation: arr[5] = 8 is a peak element because arr[4] < arr[5] > arr[6].*/
function findPeakElement(arr) {
    let low = 0;
    let high = arr.length - 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const left = mid === 0 ? -Infinity : arr[mid - 1];
        const right = mid === arr.length - 1 ? -Infinity : arr[mid + 1];
        if (arr[mid] > left && arr[mid] > right) {
            return mid; // Peak element found
        }   else if (arr[mid] < right) {
            low = mid + 1; // Move right
        } else {
            high = mid - 1; // Move left
        }
    }
    return -1; // No peak element found (should not happen with valid input)
}
// Driver Code
let arr = [1, 2, 4, 5, 7, 8, 3];    
let result = findPeakElement(arr);
console.log("Index of a peak element is:", result);


function peakElement(arr) {
    let n = arr.length;

    // If there is only one element, then it's a peak
    if (n === 1)
        return 0;

    // Check if the first element is a peak
    if (arr[0] > arr[1])
        return 0;

    // Check if the last element is a peak
    if (arr[n - 1] > arr[n - 2])
        return n - 1;

    // Search Space for binary Search
    let lo = 1, hi = n - 2;

    while (lo <= hi) {
        let mid = lo + Math.floor((hi - lo) / 2);

        // If the element at mid is a
        // peak element return mid
        if (arr[mid] > arr[mid - 1]
            && arr[mid] > arr[mid + 1])
            return mid;

        // If next neighbor is greater, then peak
        // element will exist in the right subarray
        if (arr[mid] < arr[mid + 1])
            lo = mid + 1;

        // Otherwise, it will exist in left subarray
        else
            hi = mid - 1;
    }

    return 0;
}

// Driver Code
// const arr = [ 1, 2, 4, 5, 7, 8, 3 ];
// console.log(peakElement(arr));