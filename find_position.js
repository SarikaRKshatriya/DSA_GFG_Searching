/*
Given a sorted array arr[] of infinite numbers. The task is to search for an element k in the array.
use binary search to find the position of k in arr[].
Examples:

Input: arr[] = [3, 5, 7, 9, 10, 90, 100, 130, 140, 160, 170], k = 10
Output: 4
Explanation: 10 is at index 4 in array.*/
function findPosition(arr, k) {
    let low = 0;
    let high = 1;
    while (arr[high] < k) {
        low = high;
        high *= 2; // Exponentially increase the high index
    }
    // Binary search in the range [low, high]
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (arr[mid] === k) {
            return mid;
        } else if (arr[mid] < k) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1; // Element not found
}
// Driver Code
let arr = [3, 5, 7, 9, 10, 90, 100, 130, 140, 160, 170];
let k = 10;
let result = findPosition(arr, k);
console.log("Element found at index:", result);

// Binary search function to find the element 
// in a given range
function binarySearch(arr, l, r, x) {
    if (r >= l) {
        let mid = Math.floor(l + (r - l) / 2);
        if (arr[mid] === x)
            return mid;
        if (arr[mid] > x)
            return binarySearch(arr, l, mid - 1, x);
        return binarySearch(arr, mid + 1, r, x);
    }
    return -1;
}

// Function to find the position of the key in the 
// infinite-size array (represented as an array)
function findPos(arr, key) {
    let l = 0, h = 1;

    // Find high to do binary search
    while (h < arr.length && arr[h] < key) {
        // Store previous high
        l = h;
        // Double high index
        h = 2 * h;
    }

    // Clamp high if it goes out of array bounds
    if (h >= arr.length)
        h = arr.length - 1;

    // At this point, we have updated low and high
    // indices, thus use binary search between them
    return binarySearch(arr, l, h, key);
}

// const arr = [3, 5, 7, 9, 10, 90, 100, 130, 140, 160, 170];
// const k = 170;
// const ans = findPos(arr, k);
// console.log(ans);
